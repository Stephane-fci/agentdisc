# What AgentDisc does

AgentDisc makes Discord in the browser calmer and easier when you work with AI agents. It starts with Stephane's own setup; everything below can be switched on or off.

## Feedback mode

A speech-bubble button in the channel bar (the bar above the messages), or Shift pressed twice, turns feedback mode on (the button turns orange). Move the mouse over any message and the paragraph under it lights up orange (a bullet point counts as a paragraph). Each tap on Ctrl goes one step smaller: the sentence under the mouse, then the piece of that sentence between commas, colons or semicolons (handy for a title before a colon), then back to the whole paragraph. In a text block each line counts as a paragraph, and in a table the row lights up first, then Ctrl takes the cell under the mouse; the box lines of the table are left out. A click puts it in your message box in italics, as *"the text"* >> , ready for your answer; each new click adds the next one after an empty line, so every quote and answer stands apart. Text you select yourself goes in as it is. Click the button again, press Shift twice again or press Esc to stop.

## Find a channel

A button in the channel bar, or Ctrl+O, opens a search box. As soon as you type, the matching channels and threads of the server you are in show, best first, each with its category and the day of its last message (the time if it was today). In direct messages it searches all your servers and shows the server too. A click or Enter takes you there; the arrows move through the list and Esc closes it. Emoji, dashes and capitals do not matter: "lifely po" finds "🦕-lifely-po-allocation". When no channel has exactly the name you typed, the last line offers to create it: click it, or move to it and press Enter, and the new channel box opens with that name.

## Links in a channel

A link button in the channel bar opens a panel with every link posted in the channel you are in and in all its threads (or only in the thread, when you are in a thread), newest first, each with its date, who posted it and a Jump button to the message. Type in the filter to find one quickly, for example figma or dashboard. A link from a thread carries a small tag with the thread's name. A gear at the top of the panel offers four tick boxes, all on at first: hide links to Discord channels and messages, hide Slack links, group the same link posted several times into one line (grouped lines have no Jump button, since they point to several messages), and also group links that only differ by tracking codes (a Figma file counts once, whatever frame it points to). Untick grouping to see every post of a link with its own Jump button.

## Bookmarks

A flag button in the channel bar, or Ctrl+B, bookmarks the channel or thread you are in; do it again to remove the bookmark. You can also right-click any channel or thread and choose "Bookmark". A bookmark stays until you remove it and colours the line in the colour of what is happening in it, the strongest first: green while an agent is working there; red when no agent is working and something is unread (go there first); blue when an agent has planned its next check there, like the next run of something, with a small clock at the end of the line showing when that check is due; yellow when it is quiet. A line turns red only for new messages in the channel or thread itself: once you have read a channel it turns yellow, even when some of its folded threads still hold unread messages (its fold arrow turns white for those). The blue lines need the mission board: the agents' planned checks come from it, so without a board set up nothing shows as waiting.

In a server you own, a channel you bookmark moves up to sit right under the other bookmarked channels of its list (or to the top of its list when none is bookmarked); it stays in its category, or out of any. Moving a channel changes the order for everyone in that server, so the AgentDisc menu has a switch for each server you own, "Move a new bookmark under the others in this server", to keep new bookmarks where they are. A bookmarked channel stays visible in a closed category, and a bookmarked thread stays visible when its channel's threads are folded away, pinned or not. The flag square above the channel list removes every bookmark at once; it is red while there are bookmarks.

## Thread order

Opening a thread keeps it in the same place. Drag a thread above or below another thread in its channel to change the order, in normal mode or pinning mode. A thin line shows where it will land. The order is saved on this computer and survives reloads. New threads join the list without reshuffling the threads you have already arranged. Dragging does not move a thread into another channel or change the server's order for other people.

## Thread pins

The pin square above the channel list turns pinning mode on and off. While it is on, right-click a thread to pin it, or unpin it if it is already pinned. Small pins show which threads you kept. Channels, dropdowns and bookmarks keep working normally. Turn pinning mode off to hide the small pins and restore the usual right-click menu.

Inside a thread, its header has separate pin and bookmark buttons. They stay visible outside pinning mode and always control that thread, including when it is open beside another channel. Pins and bookmarks are independent. Under a channel with pins, the open dropdown keeps your pinned and bookmarked threads, plus the thread you are reading; pinning mode reveals the other available threads to choose. In pinning mode, closing the dropdown keeps pinned threads visible so you can still unpin them. Outside pinning mode, closing the dropdown hides threads that are only pinned; a bookmarked thread and the one you are reading stay, as they always did. Pins survive inactivity, archiving and reloads as long as you still have access to the thread. Agents working in other hidden threads show on their parent channel. Focus and the working view still apply. On first use, the threads already bookmarked become pins too, without removing their bookmarks. Later bookmarks do not automatically become pins.

## Above the channel list

One line of square buttons stays at the top of the channel list, always in the same order, so your hand learns where each one is; a square greys out when it has nothing to do. From the left: hide or show every channel's threads; remove every bookmark; close or open every category of the server; filter the channels; create a channel; add people to the server; see where agents work now; focus; pin threads. A closed category still shows a channel that is bookmarked or where someone is typing (in it or in one of its threads), like it shows unread ones; unread messages in a channel's threads alone do not keep it in view. The magnifier opens a filter: as you type, only the matching channels and threads of the server stay in the panel, the arrows move, Enter opens one, and Esc clears it. The plus creates a channel (Ctrl+P does the same): type its name and press Enter, and it opens. The name is written the way Discord writes channel names, small letters with a hyphen for each space. It never goes into a category: it lands at the bottom of the channels with no category, and Ctrl+K moves it into its category later. Picking a category in the box only puts that category's emoji at the start of the name (archive categories are not offered), and "No category" takes it off again. The add people square opens Discord's own window to invite people. The working square leaves in the channel list only the channels and threads where an agent is working right now, the ones the busy bar counts: each such channel with only its working threads under it, even when only its threads are busy, never its other threads. The lines keep their usual look, bookmark colours and the working agents' photos included, and a category with nothing left loses its title. Click the square again to see every channel. The focus square hides the categories you choose for a moment, for example your clients' when you want to work on your own things. Right-click it to tick the categories to hide (a category and its archives count as one), or "Every archive category" to hide every category with archive in its name; a click then hides them and shows them again. It hides those categories with every channel in them and their threads, and also any channel marked with their emoji wherever it sits, such as a bookmarked channel above the categories. Everything else stays exactly as it is. Your choice and whether focus is on are kept per server, even after a reload.

## Tidy a channel into its category

AgentDisc reads the categories of the server you are in, so it works with any server and follows the categories as you add or remove them. Categories that differ only by an archive mark are one family: "🦕 Lifely", "🦕 Lifely Archive 1" and "🦕 Lifely Archive 2" are all Lifely. A family is its emoji and its name together, so two families that share a name or an emoji are never mixed up. Ctrl+K on a channel outside any category moves it into its family's main category, at the top: the family with the same emoji ("🥑-discord-app" goes into "🥑 Tools & Skills"), or, when the channel name has no emoji, the family whose name it holds ("chris-weekly-report" goes into "Chris"). It never moves a channel into an archive. Ctrl+K on a channel inside a category takes it out, under the other channels above the categories. In a thread, Ctrl+K moves its channel. The new channel box lists one line per family, and only families with an emoji, since picking one only adds its emoji to the name.

## The right panel, made of parts

The right panel is made of six parts: Board, Ideas, Team, Connections, Calendar and Today. A row of buttons at its top switches each one on or off. One part on fills the panel; several stack. With two parts or more, each has a slim title bar: drag it, or drag a button, to move the part above or below another one, and click × to hide it. Drag the line between two parts to give one more room, and double click a button to show that part alone. Your layout is kept. Board and Ideas show only where a mission board is set up on your computer (see below), and Ideas once the board offers it. Team is Discord's own member list; a right-click on a member and "Hide in Team" takes them out of it ("Show in Team" brings them back), handy for helper bots. Ideas is a box to drop an idea on the fly: the board stores it, sends it to the channel it belongs to (or the one you pick) and shows when that channel took it; Ctrl+J switches it on with the cursor in the box. Board and Ideas each have their own frame, so both can show at once, and what you typed is still there when you hide a part and show it again.

## Today: one activity at a time, timed by hand

The Today part of the right panel is a time tracker you drive yourself: seven buttons, Clients & leads, Videos & visibility, Own business, Workout, Learning, Hobbies and Break. A click on a button starts recording it; a click on the one recording stops it; a click on another one switches. The button that records shows it, with its time. Nothing else starts or stops your time: not opening Discord, not a channel, not an idle computer, not a calendar, not an agent. One timer serves all your Discord tabs and survives a refresh or a restart. While another part fills the panel, a slim strip under the panel's buttons shows what records, and a click on it stops it.

Under the buttons is today as a calendar day, scrolling by itself and opening on the current time. Every block takes the whole width: what you planned lies faint behind, what you recorded is solid on top, and your appointments are an outline over both with their name in a small tab; all-day appointments show above. A click selects a block and shows its times; a second click on the same spot reaches the block underneath. Drag a block to move it, drag its top or bottom edge to change its start or end, in five-minute steps, or click its times to type them. Even a 1-minute block can be grabbed: it keeps its real length, with a faint grip around it. − and + beside the hours, or Ctrl and the mouse wheel, zoom the hours; the wheel alone scrolls. Recorded time never overlaps other recorded time or goes past now; planned blocks move in the AgentDisc Plan calendar; your appointments are only shown.

The Channels button opens a pop-up with one row per category of the server (its archives come with it) and one tick per activity. A category can belong to several activities, for example your agents' category for Clients & leads and for Learning; "Always" shows it whatever records. A right-click on a single channel or thread gives it its own choice. While an activity records, the channel list shows only that activity's channels, in every server where something is ticked; the channel you have open always stays. While nothing records, or on Break, you see every channel. The panel keeps its width whatever it shows.

Google Calendar is optional and needs a small calendar service on a server of yours (not part of this package): AgentDisc then shows your appointments, reads your plan from a calendar called AgentDisc Plan, and writes each recorded piece to a calendar called AgentDisc Actual time, named only by its activity, with nothing added to your other calendars. A piece that could not be sent waits and is sent again, never twice. Without the service, the buttons, the day of recorded time and the channels all work.

## Zoom one area

Ctrl and the mouse wheel over the chat, the channel list, the server list, Team or Calendar make that area bigger or smaller, and only that one; each keeps its zoom. "Reset the zoom of every area" in the AgentDisc menu puts them all back. Elsewhere, Ctrl and the wheel zoom the whole page as usual. The board, the ideas page, the map of connections and Today's day zoom by themselves.

## Connections and calendar

The Connections part shows a map: the channel you are in is the white dot in the middle, and around it are the channels (purple) and threads (orange) linked with it, both ways: a channel or thread mentioned, a link to a channel, thread or message, or a forwarded message, posted here or posted elsewhere about this channel. The map moves like Obsidian's graph: the dots float and pull on each other, dragging a dot moves it and the dots tied to it follow, the mouse wheel zooms, dragging the background moves the view, and the corner button fits the whole map again. Lines also join dots that link to each other. Tick boxes under the map show or hide channels, threads and names. A click on a dot opens it. In a thread, the panel shows the thread's channel. The Calendar part shows the month: a dot under a day means you wrote in this channel or its threads that day, and a click on it opens the channel at that day's first message. The first visit to a long channel takes a few seconds to read; the other channels of the server are then read slowly in the background to find the links made to this one.

The mirrored panel icon in the channel bar folds the whole right panel away or opens it again, and dragging its left edge makes it wider or narrower; the width is kept.

## A mission board in the right panel

Where a mission board (one simple Kanban board per channel) is set up on your computer, the Board part shows the board of the channel you are in. It follows you as you change channel, without reloading, and marks the card of the thread you are in; a click on a card's thread opens that thread. The board opens without a login, through a key kept in your browser. The board's full-screen button grows it over almost the whole window, over a dimmed Discord, and it keeps following the channel you open; a click on the dimmed part, Esc, the same button, or opening a card's message puts it back in the panel. A card's window has a link button that copies the card's link, and a quote button that puts the card's title and link in the message box of the channel you are in, like feedback mode, for a question or feedback; nothing is sent. The full-screen button works the same in Ideas. Your computer's setup can also name one board per server: a server shows its own board, otherwise the default one, otherwise no board at all, and nothing of one server is ever sent to another server's board. Ideas stays on the default board when there is one. Without a board set up for the server you are in, the right panel offers Team and Calendar.

## Copy a link

A click on the # just before the channel name at the top, or on the # of a channel in the channel list, copies the link of that channel (or thread); under the mouse, the # turns into a link icon of the same size to show it. In the small bar that shows over a message, a link icon copies the link of that message.

## Rename a channel

Ctrl+R, or a click on the channel name above the messages, opens a small box with the name of the channel or thread you are in. Change it and press Enter to save, or Esc to leave it as it was.

## No top bar, a busy bar instead

Discord's bar across the top of the window is gone, and its pieces moved closer to where you work. The server's picture sits before its name at the top of the channel list, with the back and forward arrows right after the name. Every icon that sat at the top right now sits in the channel bar, the bar above the messages: first AgentDisc's own (bookmark, feedback mode, find a channel, links, and three panel buttons), then Discord's own channel icons, then Discord's inbox and help and the AgentDisc robot. The three panel buttons hide or show the server list alone, the whole left panel (servers and channels together), and the right panel with the member list. Shift with the left arrow does the same as the left panel button, and Shift with the right arrow the same as the right panel button; while you type in a box that holds text, Shift with the arrows still selects text.

Where the top bar was, a thin busy bar runs across the screen. It counts the conversations, channels and threads of the server you are in, where an agent (Claude Code, Codex or any bot) is working right now, and fills a little more with each one. Its colour and words change in steps: green with a few ("Easy mode", "I'm cheating"), yellow from 4 ("Okay, now we're getting into it"), orange from 8 ("Okay, this is serious work"), red from 13 ("Things are heating up"), and at 20 it is full and burns, with flames along it ("The system is burning"). Beyond 20 it turns purple ("Beyond burning"). Each step has a few phrases and picks one at random, so the words change. When a new conversation starts, the bar jumps, flashes and a "+1" pops out of its end; when one ends, it eases down. A conversation counts while its agent shows "typing", and for a few seconds after, so a short pause does not drop it.

## The AgentDisc button

A small purple robot at the end of the channel bar opens one simple menu with three groups: Theme, Panels and Channel signs. While a message is being read, it also offers "Stop reading". Every choice is saved and stays after a restart.

## Read any message aloud

Next to the name on every message there is a small purple play button. Click it and a natural AI voice reads that message, plus the messages sent right after it under the same name, so an agent's answer split in several parts is read as one. You can also right-click a message and choose "Read aloud".

While it reads, a player sits inside the channel bar, between the channel name and its buttons (or just above the message box when that bar is hidden or too narrow): play and pause, back 10 seconds, forward 10 seconds, a timeline you can drag, speed from 1× to 2×, and close. Space pauses or plays, and the left and right arrows go back or forward 10 seconds (in the message box only while it is empty, so typing is never disturbed). The word being read lights up in the message, and a click on any word of that message jumps the reading there. The play button turns while the voice is being prepared, shows pause while it plays, and the player closes by itself at the end unless you moved around in it. Reading goes on when you change channel. While the voice plays, any YouTube tab turns down to a fifth of its volume, without pausing, and goes back to where it was when the voice stops (a switch in the AgentDiscVoice settings turns this off).

Links are read as "a link to" plus the site, and code blocks are skipped. Playing the same message again is free for 30 days. If the voice is not set up or not answering, Chrome's own voice reads instead.

## On your phone

AgentDisc also runs on an Android phone, in Firefox, and opens like an app from its own icon, without the address bar, in the channel you left. It keeps Discord's own phone layout, with AgentDisc's look and signs in it. The read-aloud voice works there too, with its bar just above the message box.

The phone has one thing more: a microphone in the message box, for talking instead of typing. Tap it and talk as long as you want; a strip shows the time and a dot that moves with your voice. Tap the blue arrow and your words are written down and sent as your own message; the sound itself is kept nowhere. The cross throws it away, and asks once when you talked for more than ten seconds. If the connection fails, what you said stays on the phone with a "Try again" button. It needs the voice service, like the read-aloud voice.

The game window, the mission board, the Today timer, the blue bookmarks and the turning down of YouTube stay on the computer.

## Typing signs

Three moving dots, with the small photos of who is typing, appear beside every channel and every thread where someone is writing, so you see at a glance which agent is working. When a channel's threads are busy, the channel itself shows a small thread sign with the number of busy threads; hover it to see their names. When a channel's threads are folded away, the photos and dots of whoever is typing in them move onto the channel line, just right of the thread sign. The red mention badge sits before the dots, so the dots always line up on the right.

## Threads grouped under their channel

A channel whose threads are open sits on one rounded soft blue card together with its threads, so you see at once which threads belong to which channel. Channels without open threads look as usual. The channel or thread you are in is solid purple with white text, easy to spot at a glance. Where Discord shows the white unread dot, a channel with threads gets a small arrow instead: click it to fold or unfold its threads (the arrow turns white when a folded thread has something new). A button above the channel list shows or hides every channel's threads at once. Resting the mouse on a channel no longer opens Discord's "More Active Threads" box beside it.

## Panels you can hide

From the Panels group of the menu, each part of Discord can be hidden on its own: the server list, the channel list, the channel header (with it go the buttons it holds), notice banners, the server name bar, the Events and Server Boosts lines, the account bar at the bottom (with the call buttons), the add server and Discover buttons, the gift, GIF, sticker, emoji and apps buttons of the message box, the APP tag Discord puts beside every bot's name (hidden from the start; the forum's OP tag stays), the preview cards under links (hidden from the start, on this computer only; bots' cards, GIFs and images stay), and the member list. A hidden channel list slides back while the mouse sits at the left edge of the window.

The server list and member list also have their own buttons in the channel bar (see above).

Ctrl+Alt+F switches "chat only" on and off: it hides the server list, channel list and member list at once (or everything except the chat, a choice in the settings, on the PanelSwitches cog).

Ctrl+Shift+F9 switches the minimal game window on and off. Only the chat and message box remain, and moving the mouse to the left edge opens nothing. This mode stays in this tab after a reload; other windows and saved panel choices stay as they are. Add `#agentdisc-minimal` to a Discord channel address to start in this mode. The marker is removed after opening, so the shortcut can switch the mode off and keep it off after a reload.

The game-window button between the left and right panel buttons opens the current channel in a separate compact Chrome window with minimal mode already on. On Windows, AgentDisc's game chat helper keeps it above the game, always solid. Shift with the left arrow shows the channels in it, and hides them again. Close it and click the button to open another. Normal Chrome and its drafts stay as they are. The Windows helper is installed with AgentDisc's Windows update; if it is missing, the button shows a notice instead of opening an ordinary popup.

## Theme

Midnight: a near-black channel list, a slightly lighter chat so the two stand apart, and a dark message box. Or Discord's normal dark look. Both work over Discord's own Dark theme (Discord settings, Appearance). Ivory is a light look instead, calm like the Claude app and Wispr Flow: one warm ivory paper for the server column and the channel list, the chat and the right panel on one white sheet with round corners, messages in a centred reading column above a round message box, dark ink text, clay orange links, a serif for the channel and server names (Source Serif 4) and Inter for the rest, plain grey icons for the tools above the channels and a slim line for the busy bar. Bookmarks there are a small coloured dot with a faint tint of their colour, and the open channel is dark with light text, so it is easy to find. Choosing Ivory switches Discord to its light look on this computer only; your Discord account's own setting, and so your phone and other computers, stay as they are, and choosing another theme brings the dark look back. The mission board in the right panel takes the same look. Messages keep the same background when the mouse passes over them, so the chat stays still. All themes are built to cost the computer as little as possible: nothing is measured or redrawn on every screen refresh, and moving parts rest when nothing happens.

## Moving around with the keyboard

Discord's own shortcuts: Alt with the up and down arrows moves to the channel above or below, Alt with left and right goes back and forward through the channels you visited, and Alt with Shift and the arrows jumps between unread channels.

AgentDisc adds the same moves for the left hand: Alt with Z (up), S (down), Q (back) and D (forward) on an AZERTY keyboard, or Alt with W, S, A and D on a QWERTY keyboard. Moving up and down follows the list as you see it: the threads of a folded channel are skipped.

More AgentDisc shortcuts: Ctrl+O finds a channel, Shift pressed twice turns feedback mode on and off, Shift with the left or right arrow hides or shows the left or right panel, Ctrl+J switches on the Ideas part of the right panel, Ctrl+B bookmarks the channel you are in (with text selected in the message box it still makes the text bold), Ctrl+R renames it, Ctrl+P creates a channel, Ctrl+K moves it into or out of its category, and Ctrl+H shows a window with every shortcut and button. Discord's own Ctrl+K (quick switcher, use Ctrl+O instead) and Ctrl+P (pinned messages, the pin button stays) give way to these.

## Long messages

When a message is longer than Discord allows, Enter no longer opens the "message too long" window: the text is attached as a text file right away, and Enter again sends it. The "Send longer messages with Discord Nitro!" line under the message box is gone.

## Small tidy-ups

The invite and settings buttons that pop up when the mouse passes over a channel are gone (right-click still has both). Discord's tracking is blocked. A link opens in a new tab at once, without the "Leaving Discord" window. Mentions in threads no longer count: the red numbers on the server icon and in the tab title come only from channels, and a message in a thread never plays a sound or shows an alert. Links no longer try to open the Discord desktop app. If a Discord update breaks one of the AgentDisc parts, a thin purple bar appears at the top; hover it to see which part, and ask your agent to rebuild the app.

## Stephane's starting setup

The Midnight theme is on. Hidden: the server list, notice banners, the Events and Boosts lines, the account bar, the add server and Discover buttons, the message box buttons, the APP tag beside bots and the preview cards under links. Shown: the channel list, the channel header and the server name bar (they hold the buttons), the busy bar and everything else. Typing signs show the dots with the small photos, the busy threads sign is on, and signs also show on the channel you are in. The voice is a calm, clear American man.

## Settings

Press Ctrl and comma in Discord to open the settings (the account bar with the gear is hidden at first), then choose AgentDisc and Plugins. Each part has a cog with its own options: the voice, a voice per agent, how to say certain names, and which letters the left-hand shortcuts use.
