# AgentDisc game chat helper

One button request opens the current channel in a fresh Chrome app window, with the existing profile, minimal mode, topmost, and fully solid whether idle, focused, or hovered. The window keeps the existing size and placement: up to 660 by 800 pixels, near the right edge of the foreground monitor's working area. Each deliberate click opens a new window. Concurrent opening requests are refused. We avoid reusing windows because a saved HWND can point at another window after close. Existing windows and their workers are never selected or changed.

The channel list starts hidden. In this window, hold Shift and press the left arrow to show it; use the same shortcut to hide it again. The server list and other panels stay hidden. A reload starts with the channel list hidden again. When a focused message box or other text field holds text, Shift with the arrows keeps selecting text instead of changing panels. Use the shortcut from an empty message box or outside a text field. Normal Discord windows and saved panel settings are unchanged by this window's toggle. Tab with the left arrow has no special action.

Chrome talks to `co.sfrance.agentdisc.game_chat` through `host.bat` and Windows PowerShell 5.1 at the browser's normal rights. The only allowed extension is `jjhlicnmjdacfcedgepakpfchocpkmck`. One request is `{ "op": "open", "url": "https://discord.com/channels/123/456#agentdisc-minimal" }`. The reply is `{ "ok": true }` or `{ "ok": false, "error": "plain explanation" }`, with Chrome's four-byte little-endian framing. The helper handles one request then exits. The manifest and host both restrict the origin. Only an exact HTTPS Discord channel route with the minimal marker is accepted.

`window.ps1` reuses the earlier native window mechanism. It compares the new visible Chrome windows with the set before launch, waits for one stable window, then checks again before modifications. If more than one appears, no window is changed. The last-used existing profile comes only from Chrome's `Local State` profile name, with no profile contents or auth files read. This follows the earlier opener; simultaneous Chrome profiles still need the installer's live check to establish which profile Chrome marks last used.

The opener clears the layered-window flag, sets the topmost layout, then verifies the new window's identity and its solid and topmost flags before reporting success. It uses a temporary window property for identity checks and removes that property after setup. There is no hover worker, per-window task, or readiness file. On a failed setup, the opener restores its new window's previous style, opacity, topmost state, and bounds, leaving the new Chrome window open. Already-open windows from an earlier version keep their existing behavior. Close one and open a fresh game chat window after installation to use the solid behavior.

Install, only when John is ready:

```powershell
powershell.exe -NoLogo -NoProfile -NonInteractive -ExecutionPolicy Bypass -File "C:\AgentDisc-source\pc\game-chat\install.ps1" -SourceDirectory "C:\AgentDisc-source\pc\game-chat"
```

The installer is idempotent. It writes only `%LOCALAPPDATA%\AgentDisc\game-chat` and `HKCU\Software\Google\Chrome\NativeMessagingHosts\co.sfrance.agentdisc.game_chat`. Replace the example source checkout path with the actual copy location. The source lives outside `browser/`, and the installed copy lives outside the update mirror. The parent's automatic updater uses a temporary source copy, calls this installer after the normal extension update, then deletes that copy. Installation does not open a window or change existing windows or tasks. An old installed `hover.ps1` may remain unused; the new opener neither loads it nor starts it. Reload the extension once after its nativeMessaging permission change.

Safe checks before installation, or from any temporary copy:

```powershell
powershell.exe -NoLogo -NoProfile -NonInteractive -ExecutionPolicy Bypass -File "C:\AgentDisc-source\pc\game-chat\test.ps1"
```

The check first parses all PowerShell scripts in the helper directory without running them. Every protocol test then invokes `host.ps1 -ValidateOnly`. That switch returns after parsing and validation, before loading native calls, reading Chrome state, writing files, creating tasks, or launching Chrome. The tests cover framing, malformed/truncated input, valid routes, rejected operations, rejected origins, and rejected addresses. The check writes only test output, with no screen or pointer actions. It does not test native window setup or rollback.

The live check belongs to John when WoW is not in front. Check one button click from a signed-in channel, native topmost and cleared layered-window flag readback, unchanged size and placement, and solid text and background while idle, focused, and hovered, without test sends. Check minimal UI and no left-edge reveal, then close and click again. Check normal Chrome and unsent input remain. A missing host or an ambiguous new-window set must show the page's failure notice. Do not use yesterday's saved handle or touch its task.
