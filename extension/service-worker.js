// AgentDisc time and focus (9 Nov 2026): the timer's one owner for every Discord tab.
importScripts("time-worker.js");
importScripts("game-chat-worker.js");

chrome.commands.onCommand.addListener(async (command) => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.tabs.sendMessage(tab.id, { command });
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "openShortcuts") {
    chrome.tabs.create({ url: "about://extensions/shortcuts" });
  }
  if (message.action === "agentdiscDuck") {
    duckYouTube(!!message.on);
  }
  if (message.action === "agentdiscWaits" && sender.id === chrome.runtime.id) {
    askIdeas("/api/waits", idsOf(message.ids).slice(0, WAITS_MAX)).then(answer => sendResponse((answer && answer.waits) || {}), () => sendResponse({}));
    return true;
  }
  if (message.action === "agentdiscBookmarks" && sender.id === chrome.runtime.id) {
    askIdeas("/api/bookmarks", idsOf(message.ids)).then(() => sendResponse({}), () => sendResponse({}));
    return true;
  }
  // The page learns where Ideas lives, never the key.
  if (message.action === "agentdiscIdeas" && sender.id === chrome.runtime.id) {
    ideasService().then(service => sendResponse(service && { url: service.origin, guild: service.guild }), () => sendResponse(null));
    return true;
  }
});

// AgentDisc read aloud: while the voice plays, YouTube tabs go down to a fifth of their
// volume; when it stops, they go back to exactly where they were. Nothing is paused.
async function duckYouTube(on) {
  const tabs = await chrome.tabs.query({ url: ["*://*.youtube.com/*"] });
  for (const tab of tabs) {
    chrome.scripting.executeScript({ target: { tabId: tab.id }, world: "MAIN", func: duckPage, args: [on] }).catch(() => {});
  }
}

function duckPage(on) {
  const KEY = "__agentdiscDuck";
  const player = document.getElementById("movie_player");
  const media = () => [...document.querySelectorAll("video, audio")];
  if (on) {
    if (window[KEY]) return;
    if (player && typeof player.getVolume === "function") {
      const volume = player.getVolume();
      window[KEY] = { kind: "player", volume };
      player.setVolume(Math.max(1, Math.round(volume / 5)));
    } else {
      const list = media();
      window[KEY] = { kind: "media", volumes: list.map(m => m.volume) };
      list.forEach(m => { m.volume = m.volume / 5; });
    }
  } else {
    const saved = window[KEY];
    if (!saved) return;
    delete window[KEY];
    if (saved.kind === "player" && player && typeof player.setVolume === "function") player.setVolume(saved.volume);
    else media().forEach((m, i) => { if (saved.volumes[i] != null) m.volume = saved.volumes[i]; });
  }
}


// AgentDisc Ideas (Stephane, 24 Oct and 31 Dec 2026): his small service behind the Ideas part of
// the right panel, the blue clock on a bookmarked line (an agent has planned its next check there)
// and his bookmark list, which keeps the nightly channel cleanup away from every channel he
// bookmarked. It sits behind a Cloudflare login. Where it is set up, the file with his services'
// keys beside the app, which web pages cannot read, holds its address and key (time-service.json,
// ideas: { url, client_id, client_secret, guild }). Without it nothing is asked and nothing added.
const IDEAS_RULE = 1001;
// The mission board, gone since 1.54.0, kept up to a hundred rules from the same number on.
const IDEAS_RULES_BEFORE = 100;
const WAITS_MAX = 2000;

const idsOf = ids => Array.isArray(ids) ? [...new Set(ids.map(String).filter(id => /^\d{15,21}$/.test(id)))] : [];

async function ideasService() {
  try {
    const res = await fetch(chrome.runtime.getURL("time-service.json"), { cache: "no-store" });
    if (!res.ok) return null;
    const file = (await res.json()).ideas;
    const url = new URL(file.url);
    if (url.protocol !== "https:" || !file.client_id || !file.client_secret) return null;
    return {
      origin: url.origin,
      host: url.hostname,
      guild: String(file.guild || ""),
      headers: { "CF-Access-Client-Id": String(file.client_id), "CF-Access-Client-Secret": String(file.client_secret) }
    };
  } catch {
    return null;
  }
}

// This browser adds the key to the Ideas page's own requests, so the panel opens without a login:
// for that exact address, opened from Discord's pages or from itself, never from another page.
async function setIdeasRule() {
  const service = await ideasService();
  const before = await chrome.declarativeNetRequest.getDynamicRules().catch(() => []);
  const stale = before.map(rule => rule.id).filter(id => id >= IDEAS_RULE && id < IDEAS_RULE + IDEAS_RULES_BEFORE);
  const rules = service ? [{
    id: IDEAS_RULE,
    priority: 1,
    action: {
      type: "modifyHeaders",
      requestHeaders: Object.entries(service.headers).map(([header, value]) => ({ header, operation: "set", value }))
    },
    condition: {
      urlFilter: `|https://${service.host}/`,
      initiatorDomains: ["discord.com", service.host],
      resourceTypes: ["sub_frame", "xmlhttprequest", "script", "stylesheet", "image", "font", "media", "ping", "other"]
    }
  }] : [];
  await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds: stale, addRules: rules }).catch(() => {});
}

setIdeasRule();

async function askIdeas(path, ids) {
  const service = await ideasService();
  if (!service) return null;
  const res = await fetch(service.origin + path, {
    method: "POST", body: JSON.stringify({ ids }), cache: "no-store", credentials: "omit", redirect: "manual",
    headers: { ...service.headers, "Content-Type": "application/json", "X-AgentDisc": "1" }
  });
  return res.ok ? res.json() : null;
}
