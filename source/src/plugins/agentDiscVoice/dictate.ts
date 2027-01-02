/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import * as DataStore from "@api/DataStore";
import { sendMessage } from "@utils/discord";
import { FluxDispatcher, MessageActions, PendingReplyStore, UserStore } from "@webpack/common";

import { getView, togglePlay } from "./player";
import { hasPass, loadPass, ServiceError, writeDown } from "./service";

// Talking instead of typing (Stephane, 24 Dec: "i click a button i talk for as long as i want,
// you get the audio file, transcribe it, and show the message sent by me as a text (replacing
// the audio file)"). One recording at a time: the microphone in the message box starts it, the
// same spot sends it, the voice service writes it down, and the words go out as his own message
// in the conversation where he started. What he said stays in this browser until its words are
// sent, so a lost connection or a closed tab never costs him a long message.

export interface Dictation {
    step: "idle" | "starting" | "listening" | "writing" | "failed";
    channelId: string;
    since: number;
    note: string;
    // Something he said is still here and can be tried again.
    kept: boolean;
    // Written down, but perhaps not what he said: it only goes out on his press.
    unsure: boolean;
}

const IDLE: Dictation = { step: "idle", channelId: "", since: 0, note: "", kept: false, unsure: false };
// Speech needs no more; an hour stays around 11 MB.
const BITS = 24_000;
const KEPT = "AgentDiscVoice_recording";
const TYPES = ["audio/ogg;codecs=opus", "audio/webm;codecs=opus", "audio/mp4"];

let view = IDLE;
let service = "";
let stream: MediaStream | null = null;
let recorder: MediaRecorder | null = null;
let recording: Blob | null = null;
// Written down, not sent yet.
let words = "";
// The message he is answering, as it stood when he pressed send; undefined until then.
let answering: any;
let awake: { release(): Promise<void>; } | null = null;
let ears: AudioContext | null = null;
let listening: ReturnType<typeof setInterval> | null = null;
let level = 0;
// Each new or thrown away recording raises this; an answer for an older one is ignored.
let turn = 0;
const listeners = new Set<() => void>();

export const getDictation = () => view;
export const getLevel = () => level;

export function onDictation(fn: () => void) {
    listeners.add(fn);
    return () => void listeners.delete(fn);
}

function set(next: Partial<Dictation>) {
    view = { ...view, ...next };
    listeners.forEach(fn => fn());
}

// The microphone goes off and the screen may sleep again.
function release() {
    stream?.getTracks().forEach(t => t.stop());
    if (listening) clearInterval(listening);
    document.removeEventListener("visibilitychange", stayAwake);
    void ears?.close().catch(() => { });
    void awake?.release().catch(() => { });
    stream = recorder = ears = awake = listening = null;
    level = 0;
}

// The phone's screen stays on while he talks: when it sleeps, the microphone goes with it. The
// browser lets go of this whenever he looks at another app, so it is asked again when he is back.
async function stayAwake() {
    if (!stream || document.hidden) return;
    const mine = turn;
    const lock = await (navigator as any).wakeLock?.request("screen").catch(() => null);
    if (mine === turn && stream) awake = lock;
    else void lock?.release().catch(() => { });
}

// How loud he is right now, so he sees that he is heard.
function watchLevel(from: MediaStream) {
    try {
        ears = new AudioContext();
        void ears.resume();
        const analyser = ears.createAnalyser();
        analyser.fftSize = 512;
        ears.createMediaStreamSource(from).connect(analyser);
        const wave = new Uint8Array(analyser.fftSize);
        listening = setInterval(() => {
            analyser.getByteTimeDomainData(wave);
            level = Math.min(1, wave.reduce((top, v) => Math.max(top, Math.abs(v - 128)), 0) / 60);
        }, 100);
    } catch { }
}

export async function startDictation(channelId: string, address: string) {
    // A notice without a recording behind it, such as "no microphone", gives way to a new try.
    if (view.step !== "idle" && (view.step !== "failed" || view.kept)) return;
    const mine = ++turn;
    service = address;
    recording = null;
    words = "";
    answering = undefined;
    set({ step: "starting", channelId, since: 0, note: "", kept: false, unsure: false });
    // Nobody types while he talks; on the phone this puts the keyboard away.
    (document.activeElement as HTMLElement | null)?.blur();
    if (getView().playing) togglePlay();
    if (!hasPass() && !await loadPass()) {
        if (mine === turn) set({ step: "failed", note: "The voice pass is missing. It goes into AgentDisc's voice settings." });
        return;
    }

    let mic: MediaStream;
    try {
        mic = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, noiseSuppression: true, autoGainControl: true, echoCancellation: false } });
    } catch (e: any) {
        if (mine === turn) set({ step: "failed", note: e?.name === "NotAllowedError" ? "The browser may not use the microphone yet. Allow it for Discord and try again." : "No microphone answered." });
        return;
    }
    if (mine !== turn) return mic.getTracks().forEach(t => t.stop());

    stream = mic;
    const pieces: Blob[] = [];
    const tape = recorder = new MediaRecorder(mic, { mimeType: TYPES.find(t => MediaRecorder.isTypeSupported(t)), audioBitsPerSecond: BITS });
    const keep = () => DataStore.set(KEPT, { channelId, recording: recording ?? new Blob(pieces, { type: tape.mimeType }), cut: !recording }).catch(() => { });
    tape.ondataavailable = e => {
        if (e.data.size) pieces.push(e.data);
        // Saved on the way too: a phone that runs short closes the page in the middle of a sentence.
        if (mine === turn && pieces.length % 10 === 0) void keep();
    };
    // Also when the recording ends without him, such as a phone call taking the microphone.
    tape.onstop = () => {
        if (mine !== turn) return;
        recording = new Blob(pieces, { type: tape.mimeType });
        void keep();
        const asked = view.step === "writing";
        release();
        set({ kept: true });
        if (asked) void writeAndSend(mine);
        else set({ step: "failed", note: "The recording stopped by itself." });
    };
    tape.start(1000);
    watchLevel(mic);
    set({ step: "listening", since: Date.now() });
    document.addEventListener("visibilitychange", stayAwake);
    void stayAwake();
}

// One that was still waiting when the tab was closed.
export async function restoreDictation(address: string) {
    const left = await DataStore.get<{ channelId: string; recording: Blob; cut?: boolean; }>(KEPT);
    if (!left || view.step !== "idle") return;
    service = address;
    recording = left.recording;
    set({ step: "failed", channelId: left.channelId, note: "What you said last was not sent yet." + (left.cut ? " The end may be missing." : ""), kept: true });
}

function takeReply() {
    if (answering !== undefined) return;
    answering = PendingReplyStore.getPendingReply(view.channelId) ?? null;
    if (answering) FluxDispatcher.dispatch({ type: "DELETE_PENDING_REPLY", channelId: view.channelId });
}

export function finishDictation() {
    if (view.step !== "listening") return;
    takeReply();
    set({ step: "writing" });
    recorder?.stop();
}

export function retryDictation() {
    if (view.step !== "failed" || !recording) return;
    takeReply();
    set({ step: "writing", note: "" });
    void writeAndSend(turn);
}

// Switched off: the microphone goes off too; a finished recording stays kept.
export function stopDictation() {
    turn++;
    if (recorder?.state === "recording") recorder.stop();
    release();
    recording = null;
    words = "";
    set(IDLE);
}

export function dropDictation() {
    stopDictation();
    forget();
}

function forget() {
    recording = null;
    void DataStore.del(KEPT).catch(() => { });
    set(IDLE);
}

async function writeAndSend(mine: number) {
    const fail = (note: string, unsure = false) => { if (mine === turn) set({ step: "failed", note, unsure }); };
    if (!words) {
        let heard: Awaited<ReturnType<typeof writeDown>>;
        try {
            heard = await writeDown(service, recording!);
        } catch (e) {
            return fail(e instanceof ServiceError ? e.message : "It could not be written down.");
        }
        if (mine !== turn) return;
        if (!heard.text) return fail("I heard no words.");
        words = heard.text;
        // Poor sound, such as a car's hands-free set, can come back as words he never said (2 Jan 2027).
        if (heard.unsure) return fail(`Did you say: “${words}”`, true);
    }

    try {
        for (const content of inParts(words, UserStore.getCurrentUser()?.premiumType === 2 ? 4000 : 2000)) {
            if (mine !== turn) return;
            // false: at once. Discord would otherwise wait until he opens that channel again.
            await sendMessage(view.channelId, { content }, false, answering ? MessageActions.getSendMessageOptionsForReply(answering) : {});
            if (mine !== turn) return;
            words = words.slice(content.length).trim();
            answering = null;
        }
    } catch {
        return fail("Discord did not take it.");
    }
    if (mine === turn) forget();
}

// Discord takes 2,000 characters a message (4,000 with Nitro): a longer one goes in parts, cut
// after a sentence.
export function inParts(text: string, limit: number) {
    const parts: string[] = [];
    let rest = text.trim();
    while (rest.length > limit) {
        const head = rest.slice(0, limit);
        const sentence = Math.max(head.lastIndexOf(". "), head.lastIndexOf("? "), head.lastIndexOf("! ")) + 1;
        const cut = sentence > limit / 2 ? sentence : head.lastIndexOf(" ") > 0 ? head.lastIndexOf(" ") : limit;
        parts.push(rest.slice(0, cut).trim());
        rest = rest.slice(cut).trim();
    }
    return rest ? [...parts, rest] : parts;
}
