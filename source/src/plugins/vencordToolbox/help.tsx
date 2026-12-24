/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { closeBox, openBoxKind, showBox } from "@plugins/channelGroups/boxes";

// Ctrl+H (Stephane, 6 Oct): one window with every AgentDisc shortcut and button. Ctrl+H
// again, Esc or a click outside closes it. Keep it in step with WHAT-AGENTDISC-DOES.md.

const SHORTCUTS: [string, string][] = [
    ["Ctrl+O", "Find a channel or thread in this server, with its category and last message day; when none has the name typed, the last line creates it"],
    ["Ctrl+P", "Create a channel at the bottom of the channels with no category: small letters and hyphens as you type, a category's emoji added when you pick one (also from Ctrl+O when no channel has that name)"],
    ["Ctrl+R", "Rename this channel or thread (or click its name at the top)"],
    ["Ctrl+B", "Bookmark this channel or thread (a channel moves under the other bookmarked ones), or remove the bookmark"],
    ["Ctrl+K", "Put this channel in its category: the one with the same emoji (or, with no emoji, the one whose name it holds), never an archive; or take it out, under the other channels above the categories"],
    ["Shift twice", "Feedback mode on or off; each tap on Ctrl: the paragraph, the sentence, a piece of it (up to a comma or colon)"],
    ["Shift + ← / →", "Hide or show the left panel (only channels in the game window) / the right panel; in a box with text, Shift with the arrows still selects text"],
    ["Ctrl+Shift+F9", "Minimal game window on or off: only chat and the message box, no left-edge panels; kept for this tab only"],
    ["Ctrl+J", "Drop an idea: the right panel's Ideas part switched on, the cursor in its box (where the mission board is set up)"],
    ["Ctrl + mouse wheel", "Over the chat, the channel list, the server list, Team or Calendar: zoom that area alone, kept (the AgentDisc menu resets them all); the board, the ideas and the map zoom by themselves"],
    ["Ctrl+H", "This window"],
    ["Alt+Z / Alt+S", "Channel above / below (Alt+W / Alt+S on QWERTY)"],
    ["Alt+Q / Alt+D", "Back / forward through the channels you visited (Alt+A / Alt+D on QWERTY)"],
    ["Alt+↑ / Alt+↓", "Channel above / below (Discord's own)"],
    ["Alt+Shift+↑ / ↓", "Unread channel above / below (Discord's own)"],
    ["Space, ← →", "While a message is read aloud: pause, go back, go forward"],
    ["Enter", "On a message that is too long: attach it as a text file"],
    ["Esc", "Close a box, stop feedback mode"]
];

const BUTTONS: [string, string][] = [
    ["Busy bar", "Top of the screen: how many conversations have an agent working in this server; green, yellow, orange, red, burning at 20, purple beyond"],
    ["Picture and arrows", "Server name: the server's picture before its name, back and forward right after it"],
    ["Flag", "Channel bar: bookmark the channel or thread you are in; a newly bookmarked channel moves under the other bookmarked ones (in servers you own). A bookmarked line is green while an agent works, red when something is unread in the line itself (not in a channel's folded threads, which brighten its arrow), blue while an agent's next check is planned (a small clock on the line shows when), yellow when quiet"],
    ["Speech bubble", "Channel bar: feedback mode, click text to quote it in your reply"],
    ["Magnifier with lines", "Channel bar: find a channel"],
    ["Chain link", "Channel bar: every link posted in this channel and its threads"],
    ["Three panel icons", "Channel bar: fold or open the server list alone, the whole left panel, and the right panel"],
    ["Game window", "Between the left and right panel buttons: open this channel in a compact window that stays over the game (Windows helper required; not on the phone)"],
    ["Inbox, help, AgentDisc", "Channel bar, at its end: Discord's inbox and help, and every AgentDisc switch and setting"],
    ["# of a channel", "At the top, or in the channel list: turns into a link icon under the mouse; a click copies the link of that channel"],
    ["Link icon on a message", "In the bar that shows on hover: copy the link of that message"],
    ["Squares above the channels", "From left: hide or show every thread, remove every bookmark, close or open every category, filter the channels, create a channel, add people, where agents work now, focus (hide the categories chosen with a right-click)"],
    ["Pin and flag in a thread header", "Pin or bookmark that thread directly, even outside pinning mode. The bell keeps its notification settings"],
    ["Drag a thread", "Drop above or below another thread in the same channel to save its order. Works in normal and pinning modes; opening a thread never moves it"],
    ["Pin square", "Turn pinning mode on, then right-click threads to pin or unpin them. Turn it off to hide the pin marks and restore normal right-click menus. Pins stay independent of bookmarks. In pinning mode, closed channels keep their pins visible; outside it, pin-only threads follow the dropdown. Pinning mode reveals other available threads to choose"],
    ["Arrow left of a channel", "Fold or open that channel's threads"],
    ["Today", "Right panel: seven activity buttons. A click starts recording that activity, a click on the one recording stops it, a click on another switches. Below, today: your plan (faint), what you recorded (solid) and your appointments (an outline), each across the whole width. − and + beside the hours, or Ctrl and the wheel over the day, zoom its hours. Click a block to select it and see its times (click again on the same spot to reach the block underneath); drag it to move it, drag its top or bottom edge to change its start or end (five-minute steps), or click its times to type them. A short block keeps its real length, with a faint grip around it. Recorded time never overlaps other recorded time or goes past now; appointments are only shown. Channels: which channels each activity shows, several allowed per category; while one records, the channel list shows only its channels"],
    ["Board, Ideas, Team, Connections, Calendar, Today", "Top of the right panel: a click shows or hides that part, a double click shows it alone, dragging a button or a part's title bar moves the part, dragging the line between two parts shares the room. Parts: the channel's mission board; a box to drop an idea, which goes to the right channel; the server's members (a right-click on one hides or shows them there); the map of the channels and threads linked with this one; your calendar. Board and Ideas only where the board is set up"],
    ["Mission board", "Right panel, Board: the board of the channel you are in, its open thread's card marked; a click on a card's thread opens it"],
    ["Map", "Right panel, Connections: channels (purple) and threads (orange) linked with this channel, both ways; drag dots, zoom with the wheel, click a dot to open it; tick boxes for channels, threads and names"],
    ["Right panel edge", "Drag it to make the right panel wider or narrower"],
    ["Calendar above the members", "The days you wrote here; click a marked day to open its first message"],
    ["Play button on a message", "Read it aloud; the words light up as they are read"],
    ["Microphone in the message box", "On the phone: talk instead of typing. Tap it, talk as long as you want, tap the blue arrow, and your words are sent as your message"]
];

function Rows({ rows }: { rows: [string, string][]; }) {
    return (
        <div className="agentdisc-help-rows">
            {rows.map(([key, what], i) => (
                <div key={i} className="agentdisc-help-row">
                    <span className="agentdisc-help-key">{key}</span>
                    <span className="agentdisc-help-what">{what}</span>
                </div>
            ))}
        </div>
    );
}

function Help() {
    return (
        <div className="agentdisc-find-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) closeBox(); }}>
            <div
                className="agentdisc-find agentdisc-help"
                role="dialog"
                aria-label="AgentDisc shortcuts"
                tabIndex={-1}
                ref={el => el?.focus()}
                onKeyDown={e => { if (e.key === "Escape") { e.preventDefault(); closeBox(); } }}
            >
                <div className="agentdisc-namebox-title">Shortcuts</div>
                <Rows rows={SHORTCUTS} />
                <div className="agentdisc-namebox-title">Buttons</div>
                <Rows rows={BUTTONS} />
            </div>
        </div>
    );
}

export function toggleHelp() {
    if (openBoxKind() === "help") closeBox();
    else showBox(<Help />, "help");
}
