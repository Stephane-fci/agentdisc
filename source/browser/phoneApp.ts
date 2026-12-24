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
// https://discord.com/humans.txt?agentdisc and opens on Discord.

const app = {
    name: "AgentDisc",
    short_name: "AgentDisc",
    start_url: "https://discord.com/channels/@me?agentdisc",
    scope: "https://discord.com/",
    display: "standalone",
    background_color: "#1e1f22",
    theme_color: "#1e1f22",
    icons: [{ src: `data:image/png;base64,${icon}`, sizes: "512x512", type: "image/png", purpose: "any maskable" }]
};

function show() {
    const link = document.createElement("link");
    link.rel = "manifest";
    link.href = "data:application/manifest+json," + encodeURIComponent(JSON.stringify(app));
    document.head.append(link);

    document.title = app.name;
    document.body.textContent = "Open Firefox's menu (⋮) and tap \"Add app to Home screen\". AgentDisc then opens like an app.";
    Object.assign(document.body.style, { margin: "0", padding: "15vh 8vw", background: app.background_color, color: "#fff", font: "600 clamp(18px, 3vw, 28px)/1.5 sans-serif" });
}

// 2. Looking the same as in the browser. Firefox opens an installed app in its phone mode, where
// Discord shows its small phone layout. AgentDisc is made for the computer layout, so on a phone it
// asks for that one itself, the way Firefox's own "Desktop site" does: a computer's name and a page
// 980 wide.
function asComputer() {
    const [version] = /[\d.]+$/.exec(navigator.userAgent) ?? ["140.0"];
    const name = `Mozilla/5.0 (X11; Linux x86_64; rv:${version}) Gecko/20100101 Firefox/${version}`;
    Object.defineProperty(navigator, "userAgent", { get: () => name, configurable: true });

    new MutationObserver((_, seen) => {
        const view = document.querySelector<HTMLMetaElement>("meta[name=viewport]");
        if (!view) return;
        seen.disconnect();
        view.content = "width=980";
    }).observe(document, { childList: true, subtree: true });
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

if (IS_USERSCRIPT) {
    if (location.pathname === "/humans.txt" && location.search === "?agentdisc") {
        if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", show, { once: true });
        else show();
    } else if (/Android/.test(navigator.userAgent)) {
        whereHeLeft();
        asComputer();
    }
}
