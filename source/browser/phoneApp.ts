/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// AgentDisc on the phone, opening like an app (Stephane, 24 Dec 2026: "as if it was an app so that
// when i open ot i dont see the search bar on the top").

import icon from "file://icon-512.png?base64";

// 1. Getting onto the home screen. Firefox leaves its address bar away only for a site whose page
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

// 2. Opening where he left it, like an app. Discord's web page always starts on the friends list, and
// the phone closes an app it needs the room of. Discord hides localStorage later on, so it is taken here.
function whereHeLeft() {
    const { localStorage: kept } = window;
    if (location.search === "?agentdisc") history.replaceState(null, "", kept.getItem("AgentDisc_place") ?? "/channels/@me");
    document.addEventListener("visibilitychange", () => {
        if (document.hidden && location.pathname.startsWith("/channels/")) kept.setItem("AgentDisc_place", location.pathname);
    });
}

// 3. The keyboard. Firefox lays it over the page, so the message box he writes in lies behind it until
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
    if (location.pathname === "/humans.txt" && location.search === "?agentdisc") {
        if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", show, { once: true });
        else show();
    } else if (/Android/.test(navigator.userAgent)) {
        whereHeLeft();
        aboveKeyboard();
    }
}
