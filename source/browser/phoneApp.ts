/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// AgentDisc on the phone, opening like an app (Stephane, 24 Dec 2026: "as if it was an app so that
// when i open ot i dont see the search bar on the top").

import icon from "file://icon-512.png?base64";

// 1. Being in Discord's page before Discord. This script has to stand there before Discord's own code runs, and
// Violentmonkey cannot promise that. A page that Firefox takes from its own store is there before the pass is read
// that lets a script in, and once the phone has closed Firefox's parts to make room, the script comes seconds late.
// Loading the page once more was the same race again, and his phone lost it (26 Dec 2026). So nobody races: a page
// it comes too late for is left for Discord's small text page, which has no code and no rules of its own. There
// AgentDisc starts first and then brings Discord in itself.
declare const GM_info: { injectInto?: "page" | "content"; };

const SMALL = "/humans.txt", { pathname, search } = location, asked = new URLSearchParams(search);
const isDiscord = (address: string) => /^\/(channels|login|app)(?![\w-])/.test(address);
// Discord's own code runs once the list of its parts has its own way of adding to it, and it hides sessionStorage then
const tooLate = () => GM_info.injectInto === "content" || !window.sessionStorage || Object.hasOwn((window as any).webpackChunkdiscord_app ?? {}, "push");

// Discord is asked first: a phone just woken, or without a connection, would show Firefox's error page
function open(address: string) {
    window.fetch(location.origin + SMALL, { cache: "no-store" })
        .then(() => location.replace(location.origin + address), () => setTimeout(open, 2000, address));
}

function overTheSmallPage() {
    if (Date.now() - Number(asked.get("plain")) < 60_000) return; // it did not help a moment ago, see below
    // the address he opened: Discord alone may have moved to the friends list meanwhile
    const opened = performance.getEntriesByType("navigation")[0].name.slice(location.origin.length);
    open(`${SMALL}?agentdisc=${encodeURIComponent(isDiscord(opened) ? opened : pathname)}`);
}

function bringDiscordIn(address: string) {
    const page = new XMLHttpRequest();
    try {
        page.open("GET", location.origin + "/app", false);
        if (GM_info.injectInto !== "content") page.send();
    } catch { }
    if (page.status !== 200) { // no connection, or not let in here either: a few more tries, then Discord without AgentDisc
        const n = Number(asked.get("try")) + 1;
        setTimeout(open, 1000, n < 5 ? `${SMALL}?agentdisc=${encodeURIComponent(address)}&try=${n}` : `${address.split("?")[0]}?plain=${Date.now()}`);
        return false;
    }
    history.replaceState(null, "", address);
    document.open(); // empties the page, all that AgentDisc sets up from here on stays
    // Discord needs some seconds on the phone and brings no colour of its own until then: a dark page with the icon, not a white one
    document.write(`<!doctype html><style>html{background:${app.background_color} url(data:image/png;base64,${icon}) center/28vmin no-repeat fixed}</style>`);
    setTimeout(() => {
        document.write(page.responseText);
        document.close();
    });
    return true;
}

// 2. Getting onto the home screen. Firefox leaves its address bar away only for a site whose page
// describes itself as an app. Discord's own pages refuse any such description but Discord's; its
// plain text pages have no rule against it. So the app is put on the home screen from
// https://discord.com/humans.txt?agentdisc and opens on Discord. It starts at the sign-in address:
// the Discord app claims the channel addresses, and Firefox would ask at each start which app to use.

const app = {
    name: "AgentDisc",
    short_name: "AgentDisc",
    start_url: "https://discord.com/login?agentdisc",
    scope: "https://discord.com/",
    display: "standalone",
    background_color: "#1e1f22",
    theme_color: "#1e1f22",
    // Firefox loses a picture it has already used once; the time makes it a new one
    icons: [{ src: `data:image/png;at=${Date.now()};base64,${icon}`, sizes: "512x512", type: "image/png", purpose: "any maskable" }]
};

// Firefox looks for the description once, when a page is ready, and on a phone this script often comes
// after that. A page written anew is ready anew.
function show() {
    const link = "data:application/manifest+json," + encodeURIComponent(JSON.stringify(app));
    document.open();
    document.write(`<!doctype html><title>${app.name}</title><link rel="manifest" href="${link}">
        <body style="margin:0;padding:15vh 8vw;background:${app.background_color};color:#fff;font:600 clamp(18px,3vw,28px)/1.5 sans-serif">
        Open Firefox's menu (⋮) and tap "Add app to Home screen". AgentDisc then opens like an app.`);
    document.close();
}

// 3. Opening where he left it, like an app. Discord's web page always starts on the friends list, and
// the phone closes an app it needs the room of. Discord hides localStorage later on, so it is taken here.
function whereHeLeft() {
    const { localStorage: kept } = window;
    if (location.search === "?agentdisc") history.replaceState(null, "", kept.getItem("AgentDisc_place") ?? "/channels/@me");
    document.addEventListener("visibilitychange", () => {
        if (document.hidden && location.pathname.startsWith("/channels/")) kept.setItem("AgentDisc_place", location.pathname);
    });
}

// 4. The keyboard. Firefox lays it over the page, so the message box he writes in lies behind it until
// the first letter. With this the page gets smaller instead, and everything stays in view above it.
function aboveKeyboard() {
    new MutationObserver((_, seen) => {
        const view = document.querySelector<HTMLMetaElement>("meta[name=viewport]");
        if (!view) return;
        seen.disconnect();
        view.content += ", interactive-widget=resizes-content";
    }).observe(document, { childList: true, subtree: true });
}

if (IS_USERSCRIPT) {
    const address = pathname === SMALL ? asked.get("agentdisc") : null;
    if (address === "") {
        if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", show, { once: true });
        else show();
    } else {
        if (address && isDiscord(address)) {
            if (!bringDiscordIn(address)) throw new Error("AgentDisc: Discord is brought in at the next try"); // nothing below may run
        } else if (isDiscord(pathname) && tooLate()) {
            overTheSmallPage();
            throw new Error("AgentDisc: too late for this page, it goes over the small one");
        }
        if (/Android/.test(navigator.userAgent)) {
            whereHeLeft();
            aboveKeyboard();
        }
    }
}
