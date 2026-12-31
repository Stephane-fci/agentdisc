/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { metaReady } from "@utils/web-metadata";
import { ChannelStore, MessageActions, NavigationRouter, SelectedChannelStore } from "@webpack/common";

// Ideas in the right panel (Stephane, 24 Oct: "A pannel where I could quickly capture ideas on
// the fly"). The page itself is his own small service (agentdisc-ideas-service): it saves the
// idea, wakes the agent of the channel he had open and shows what became of it.
//
// The service's address comes from a setup file beside the app, which only the app's background
// part reads (service-worker.js, which also adds the service's key to its requests); this page
// asks it for the address and for the server the service belongs to. Without the file there is
// no Ideas part.
//
// One frame lives for the whole session, laid over its place in the panel, so switching channels
// or hiding the part never reloads it and nothing he typed is lost. In a server that is not the
// service's own, Ideas works too, but the page is not told which channel is open: the agent
// chooses one.
//
// The frame can grow to almost the whole window (Stephane, 20 Oct): the page's own button asks,
// the frame moves over a dim layer; a click on that layer, Esc or opening a message puts it back.

const ASK = "AGENTDISC_IDEAS";
const ANSWER = "AGENTDISC_IDEAS_ANSWER";

// Chrome itself keeps the frame on its place (CSS anchor positioning, 21 Oct: a script that
// measured it all day long kept the computer busy). The part needs a browser that can.
const ANCHOR = "--agentdisc-ideas";
const ANCHORS = typeof CSS !== "undefined" && CSS.supports?.(`anchor-name: ${ANCHOR}`) === true;

let service: { origin: string; guild: string | null; } | null = null;
const listeners = new Set<() => void>();

let frame: HTMLIFrameElement | null = null;
let dim: HTMLElement | null = null;
let slot: HTMLElement | null = null;
let watcher: ResizeObserver | null = null;
// The page said it is there; before that it hears nothing.
let ready = false;
// The slot is on screen and big enough to hold the frame.
let room = false;
let full = false;
let last = false;
let look = "dark";
// Until when the cursor is still wanted in the idea box: a page that answers late never takes it
// from what he types meanwhile.
let focusUntil = 0;
// The open channel, or null in a server that is not the service's own.
let channel: { id: string; name: string; } | null = null;
let started = false;

export const hasIdeas = () => service != null;

export function onIdeasFound(fn: () => void) {
    listeners.add(fn);
    return () => void listeners.delete(fn);
}

function tell(what: string, more: object) {
    if (ready && service) frame?.contentWindow?.postMessage({ type: `agentdisc-ideas:${what}`, ...more }, service.origin);
}

const tellChannel = () => tell("show", { channel: channel?.id ?? null, name: channel?.name ?? "" });

function sendFocus() {
    if (Date.now() > focusUntil || !ready || !frame || frame.style.display !== "block") return;
    focusUntil = 0;
    frame.focus();
    tell("focus", {});
}

function place() {
    if (!frame) return;
    frame.style.display = full || (slot && room) ? "block" : "none";
    sendFocus();
}

// (Re)load the page: the first time, and again at the next channel while it never answered, such
// as after a start with no connection.
function load() {
    if (!frame || !service) return;
    ready = false;
    frame.src = `${service.origin}/${channel ? `c/${channel.id}` : ""}?panel=1&grow=1&look=${look}`;
}

export function attachIdeas(element: HTMLElement) {
    slot = element;
    room = false;
    element.style.setProperty("anchor-name", ANCHOR);
    if (!frame) {
        frame = document.createElement("iframe");
        frame.className = "agentdisc-ideas-frame";
        frame.classList.toggle("agentdisc-ideas-last", last);
        frame.title = "Ideas";
        document.body.append(frame);
    }
    watcher ??= new ResizeObserver(entries => {
        const box = entries[entries.length - 1].contentRect;
        room = box.width > 40 && box.height > 40;
        place();
    });
    watcher.disconnect();
    watcher.observe(element);
    place();
}

export function detachIdeas(element: HTMLElement) {
    if (slot !== element) return;
    watcher?.disconnect();
    slot = null;
    place();
}

export function showIdeas(guild: string, id: string, name: string) {
    channel = guild === service?.guild ? { id, name } : null;
    if (ready) tellChannel();
    else load();
}

// The frame of the stack's last part takes the sheet's round corner (Ivory).
export function setIdeasLast(bottom: boolean) {
    last = bottom;
    frame?.classList.toggle("agentdisc-ideas-last", bottom);
}

// Ctrl+J and a click that switches Ideas on: the cursor in the idea box.
export function focusIdeas() {
    focusUntil = Date.now() + 5000;
    sendFocus();
}

export function setIdeasLook(next: string) {
    look = next;
    tell("look", { look });
}

function setFull(next: boolean) {
    if (frame && full !== next) {
        full = next;
        frame.classList.toggle("agentdisc-ideas-full", next);
        if (next) {
            if (!dim) {
                dim = document.createElement("div");
                dim.className = "agentdisc-ideas-dim";
                dim.addEventListener("click", () => setFull(false));
            }
            document.body.append(dim);
            document.addEventListener("keydown", onEscape, true);
        } else {
            dim?.remove();
            document.removeEventListener("keydown", onEscape, true);
        }
        place();
    }
    // The page's own button shows the real size only once it hears it from here.
    tell("size", { full });
}

function onEscape(e: KeyboardEvent) {
    if (e.key !== "Escape") return;
    e.preventDefault();
    e.stopPropagation();
    setFull(false);
}

function openMessage(data: any) {
    if (typeof data.channel !== "string" || !/^\d+$/.test(data.channel)) return;
    const said = typeof data.guild === "string" && /^\d+$/.test(data.guild) ? data.guild : null;
    const guild = said ?? ChannelStore.getChannel(data.channel)?.guild_id ?? "@me";
    const message = typeof data.message === "string" && /^\d+$/.test(data.message) ? data.message : null;
    // Back to the panel first, so he lands on the message.
    setFull(false);
    // In the channel already open, going to the same address does nothing: Discord's own jump.
    if (message && SelectedChannelStore.getChannelId() === data.channel) {
        MessageActions.jumpToMessage({ channelId: data.channel, messageId: message, flash: true, jumpType: "INSTANT" });
        return;
    }
    NavigationRouter.transitionTo(`/channels/${guild}/${data.channel}${message ? `/${message}` : ""}`);
}

function onMessage(e: MessageEvent) {
    const { data } = e;
    // The background part's answer, passed on by content.js.
    if (e.source === window && data?.type === ANSWER && !service) {
        try {
            const url = new URL(data.url);
            if (url.protocol !== "https:") return;
            service = { origin: url.origin, guild: typeof data.guild === "string" ? data.guild : null };
        } catch {
            return;
        }
        listeners.forEach(fn => fn());
        return;
    }
    if (!frame || !service || e.source !== frame.contentWindow || e.origin !== service.origin) return;
    if (data?.type === "agentdisc-ideas:ready") {
        ready = true;
        tellChannel();
        tell("look", { look });
        tell("size", { full });
        sendFocus();
    }
    if (data?.type === "agentdisc-ideas:size") setFull(data.full === true);
    if (data?.type === "agentdisc-ideas:open") openMessage(data);
}

export async function startIdeas() {
    if (!ANCHORS) return;
    started = true;
    window.addEventListener("message", onMessage);
    // The in-between script listens once the page has loaded.
    await metaReady;
    if (started) window.postMessage({ type: ASK }, location.origin);
}

export function stopIdeas() {
    started = false;
    window.removeEventListener("message", onMessage);
    setFull(false);
    watcher?.disconnect();
    frame?.remove();
    frame = slot = watcher = service = channel = null;
    ready = room = false;
    focusUntil = 0;
}
