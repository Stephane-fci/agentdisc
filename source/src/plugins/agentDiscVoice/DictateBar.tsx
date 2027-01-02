/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { ChatBarButton, ChatBarButtonFactory } from "@api/ChatButtons";
import { ChannelStore, SelectedChannelStore, useEffect, useState } from "@webpack/common";

import { Dictation, dropDictation, finishDictation, getDictation, getLevel, onDictation, retryDictation, startDictation } from "./dictate";
import { messageBox, press, Spinner } from "./PlayBar";

// While he talks, one strip covers the message box: throw away on the left, the time and his
// voice in the middle, send on the right, where the microphone was. Something that did not go
// through waits above the box instead, so he can always type.

const MIC = "M12 15a4 4 0 0 0 4-4V6a4 4 0 0 0-8 0v5a4 4 0 0 0 4 4zm7-4a1 1 0 1 0-2 0 5 5 0 0 1-10 0 1 1 0 1 0-2 0 7 7 0 0 0 6 6.92V20H9a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2h-2v-2.08A7 7 0 0 0 19 11z";
const SEND = "M4.4 19.6a1 1 0 0 1-1.35-1.2L5.1 12.9 13 12 5.1 11.1 3.05 5.6A1 1 0 0 1 4.4 4.4l17 7.1a.55.55 0 0 1 0 1z";
const CLOSE = "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z";

export const MicIcon = ({ size = 20 }: { size?: number | string; }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={MIC} /></svg>
);
const Icon = ({ d }: { d: string; }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={d} /></svg>
);

// The microphone in Discord's own message box.
export function dictateButton(address: () => string | null): ChatBarButtonFactory {
    return function DictateButton({ isAnyChat, channel }) {
        const service = address();
        if (!isAnyChat || !service) return null;
        const start = () => void startDictation(channel.id, service);
        return (
            <ChatBarButton tooltip="Talk instead of typing" onClick={start} buttonProps={press(start)}>
                <MicIcon />
            </ChatBarButton>
        );
    };
}

function place(waiting: boolean): React.CSSProperties {
    const r = messageBox();
    if (!r) return { left: 8, right: 8, bottom: 8 };
    if (!waiting) return { left: r.left, width: r.width, bottom: window.innerHeight - r.bottom, minHeight: r.height };
    const reading = document.querySelector(".agentdisc-voice-bar:not(.agentdisc-voice-inline)")?.getBoundingClientRect();
    return { left: r.left, width: r.width, bottom: window.innerHeight - (reading?.top ?? r.top) + 6 };
}

function useTick(ms: number) {
    const [, tick] = useState(0);
    useEffect(() => {
        const timer = setInterval(() => tick(n => n + 1), ms);
        return () => clearInterval(timer);
    }, []);
}

function Strip({ v }: { v: Dictation; }) {
    useTick(200);
    const [sure, setSure] = useState(false);
    const talked = v.since ? Math.floor((Date.now() - v.since) / 1000) : 0;

    useEffect(() => {
        if (!sure) return;
        const timer = setTimeout(() => setSure(false), 3000);
        return () => clearTimeout(timer);
    }, [sure]);

    // A slip of the finger never costs him a long message: past ten seconds it asks once.
    const drop = () => !sure && (v.kept || v.step === "listening" && talked > 10) ? setSure(true) : dropDictation();
    const goesTo = v.channelId !== SelectedChannelStore.getChannelId() && ChannelStore.getChannel(v.channelId);
    const elsewhere = goesTo && (goesTo.name ? `for #${goesTo.name}` : "for another chat");

    return (
        <div className="agentdisc-dictate" style={place(v.step === "failed")} role="region" aria-label="Talk instead of typing">
            <button className={"agentdisc-dictate-btn" + (sure ? " agentdisc-dictate-sure" : "")} aria-label="Throw away" onClick={drop}>
                {sure ? "Throw away?" : <Icon d={CLOSE} />}
            </button>
            <div className="agentdisc-dictate-text">
                {v.step === "starting" && "Opening the microphone…"}
                {v.step === "listening" && <>
                    <span className="agentdisc-dictate-dot" style={{ transform: `scale(${0.7 + getLevel() * 1.1})` }} />
                    <span className="agentdisc-dictate-time">{Math.floor(talked / 60)}:{String(talked % 60).padStart(2, "0")}</span>
                    <span className="agentdisc-dictate-hint">{elsewhere || "I'm listening"}</span>
                </>}
                {v.step === "writing" && <><Spinner size={18} /><span>Writing it down{elsewhere && ` ${elsewhere}`}…</span></>}
                {v.step === "failed" && <span className="agentdisc-dictate-note">{v.note}{v.kept && elsewhere && ` It is ${elsewhere}.`}</span>}
            </div>
            {v.step === "listening" && <button className="agentdisc-dictate-btn agentdisc-dictate-send" aria-label="Send" onClick={finishDictation}><Icon d={SEND} /></button>}
            {v.step === "failed" && v.kept && <button className="agentdisc-dictate-btn agentdisc-dictate-again" onClick={retryDictation}>{v.unsure ? "Send" : "Try again"}</button>}
        </div>
    );
}

export function DictateBar() {
    const [v, setV] = useState(getDictation());
    useEffect(() => onDictation(() => setV(getDictation())), []);
    return v.step === "idle" ? null : <Strip v={v} />;
}
