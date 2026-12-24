// ==UserScript==
// @name            AgentDisc
// @description     Discord in the browser, set up for working with agents. For Firefox (also on Android) with Violentmonkey or Tampermonkey. Built on Vencord (GPL-3.0).
// @version         %version%
// @author          Stephane Franceschini, built on Vencord by Vendicated (https://github.com/Vendicated)
// @namespace       https://github.com/Stephane-fci/agentdisc
// @homepageURL     https://github.com/Stephane-fci/agentdisc
// @updateURL       https://github.com/Stephane-fci/agentdisc/releases/latest/download/AgentDisc.user.js
// @downloadURL     https://github.com/Stephane-fci/agentdisc/releases/latest/download/AgentDisc.user.js
// @icon            https://raw.githubusercontent.com/Stephane-fci/agentdisc/main/extension/icon-128.png
// @license         GPL-3.0
// @match           *://*.discord.com/*
// @exclude         *://*.discord.com/developers*
// @grant           GM_xmlhttpRequest
// @grant           unsafeWindow
// @run-at          document-start
// @compatible      firefox Firefox + Violentmonkey or Tampermonkey
// ==/UserScript==


// AgentDisc on his phone (24 Dec 2026): Firefox on Android with Violentmonkey runs this file and fetches each
// new release by itself. To open it like an app, see browser/phoneApp.ts.

// this is a compiled and minified version. For the source code, visit the GitHub repo
