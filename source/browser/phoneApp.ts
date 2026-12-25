/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// AgentDisc on the phone, opening like an app (Stephane, 24 Dec 2026: "as if it was an app so that
// when i open ot i dont see the search bar on the top").

import icon from "file://icon-512.png?base64";

// 1. Getting into Discord at all. Violentmonkey lets this script into Discord's own page with a pass that it
// reads as the page arrives, if it has this script ready by then. After five idle minutes it has to make the
// script ready anew, and a page that Firefox takes from its own store is there before that: whenever the phone
// had closed the app to make room, and at many a fresh opening. Then the pass is missed, the script runs beside
// the page and cannot reach Discord: nothing of AgentDisc to be seen (25 Dec 2026). Such a page is loaded once
// more, and by then all is ready. If that did not help either, the page stays as it is: there is never a third load.
declare const GM_info: { injectInto?: "page" | "content"; };

function besideThePage() {
    const { sessionStorage: kept } = window, here = location.href, mark = "AgentDisc_again " + here;
    const second = Date.now() - Number(kept.getItem(mark)) < 60_000;
    kept.removeItem(mark); // it stands for one load only: the phone may close the app again right away
    if (GM_info.injectInto !== "content" || second) return false;
    // Discord is asked first: a phone just woken, or without a connection, would show Firefox's error page
    const again = () => window.fetch(location.origin + "/humans.txt", { cache: "no-store" }).then(() => {
        kept.setItem(mark, String(Date.now()));
        history.replaceState(null, "", here); // Discord alone may have moved to the friends list meanwhile
        location.reload();
    }, () => setTimeout(again, 2000));
    again();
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
    if (location.pathname === "/humans.txt" && location.search === "?agentdisc") {
        if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", show, { once: true });
        else show();
    } else {
        if (besideThePage()) throw new Error("AgentDisc: this page is loaded once more, over the internet"); // nothing below may run
        if (/Android/.test(navigator.userAgent)) {
            whereHeLeft();
            aboveKeyboard();
        }
    }
}
