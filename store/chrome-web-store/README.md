# Chrome Web Store submission

Everything the [Developer Dashboard](https://chrome.google.com/webstore/devconsole) asks for, ready to paste. Upload `dist/better-browser.zip` from `npm run package`, or the `better-browser.zip` attached to the GitHub release.

## Store listing tab

| Field | Value |
| --- | --- |
| Description (English, default) | [`description.en.txt`](description.en.txt) |
| Description (Portuguese, Brazil) | [`description.pt_BR.txt`](description.pt_BR.txt) |
| Description (Spanish) | [`description.es.txt`](description.es.txt) |
| Category | Developer Tools |
| Language | English (the other languages come from `extension/_locales`) |
| Store icon | `extension/icons/128.png` |
| Screenshots (1280×800) | `screenshots/<language>/*.png` |
| Small promo tile (440×280) | `promo/small-tile.<language>.png` |
| Marquee promo tile (1400×560) | `promo/marquee.<language>.png` |
| Homepage URL | https://github.com/redvulps/better-browser |
| Support URL | https://github.com/redvulps/better-browser/issues |

The promo images come from `promo/promo.vectorcraft`, one artboard per image. Edit them in VectorCraft and export each artboard at scale 1 as a 24-bit PNG. The screenshots are real captures of the extension driving a demo page.

The short description comes from `extensionDescription` in each `extension/_locales/<language>/messages.json` and appears automatically.

## Privacy tab

**Single purpose**

> Better Browser lets an AI agent that the user pairs through the Model Context Protocol open, read and interact with web pages in a dedicated tab group of the user's own browser profile.

**Permission justifications**

| Permission | Justification |
| --- | --- |
| `tabGroups` | Creates one "BetterBrowser" tab group per agent conversation and keeps the agent confined to it. The agent can only act on tabs inside its group, and moving a tab out of the group releases it from agent control. |
| `webNavigation` | Uses `onCreatedNavigationTarget` to detect tabs opened from a controlled tab (for example a link with `target="_blank"`) so they join the same conversation's group. No navigation history is read or stored. |
| `scripting` | Injects the bundled scripts that read page text and form controls, click elements and fill fields in tabs of the agent's group, draw the virtual pointer that shows where the agent acts, and display the "BetterBrowser is controlling this browser" notice while an agent controls tabs. |
| `storage` | `storage.local` keeps the pairing token, the browser name and ID, the bridge address, the pause state and a history of the last 200 actions. `storage.session` maps conversations to their tabs and groups. Nothing leaves the browser through storage. |
| `alarms` | A one-minute alarm reconnects the extension to the local bridge after the service worker is suspended or the bridge restarts. |
| `debugger` | Attached to a single tab of the agent's group only when the agent asks for a screenshot or a recording. It calls only `Page.getLayoutMetrics` and `Page.captureScreenshot` to capture full pages without scrolling and to take video frames, then detaches. The extension never attaches to tabs outside the group or uses other DevTools Protocol domains. |
| `offscreen` | Creates an offscreen document (reason `BLOBS`) that encodes captured frames into a WebM video with `MediaRecorder`, which is not available in the service worker. The document closes when the recording ends. |
| Host permissions (`http://*/*`, `https://*/*`) | The user decides which sites the agent works on, so the extension must be able to inject its scripts into any HTTP or HTTPS page opened in the agent's group. The same access shows the control notice on pages while an agent controls the browser. Pages outside the agent's group are never read or controlled. |

**Remote code:** No, I am not using remote code. All JavaScript ships in the package; the extension never evaluates code received from the bridge.

**Data usage:** check these categories:

- **Website content:** text, form controls, screenshots and recordings of tabs in the agent's group, sent to the AI agent the user paired.
- **Web history:** addresses and titles of tabs in the agent's group, sent to that agent, and the site origins kept in the local action history.

Then certify all three statements: not sold to third parties, not used for unrelated purposes, not used for creditworthiness or lending.

**Privacy policy URL:** https://github.com/redvulps/better-browser/blob/main/PRIVACY.md

## Distribution tab

- Visibility: **Public**
- Regions: all regions

## Test instructions tab

> Better Browser needs its open-source MCP server, which runs locally. No account or credentials are required.
>
> 1. Install Node.js 22.13 or later. Run `git clone https://github.com/redvulps/better-browser.git && cd better-browser && npm ci && npm run build`.
> 2. Start the MCP Inspector against the server: `npx @modelcontextprotocol/inspector node dist/mcp.js`. Click **Connect** in the page it opens.
> 3. Under **Tools**, run `list_browsers`. The server starts the local bridge on `127.0.0.1:8717`, and the extension popup changes from "Waiting for bridge" to "Available". Copy the browser `id` from the result.
> 4. In the extension popup, open **Access token**, click **Show token** and copy it. Run `pair_browser` with that `browserId` and `token`.
> 5. Run `browser` with `command` set to `{"action":"navigate","url":"https://example.com"}`. A tab opens in a blue "BetterBrowser" group and every page shows "BetterBrowser is controlling this browser". Copy the `sessionId` from the result.
> 6. Run `browser` with the same `sessionId` and `{"action":"read"}`, then `{"action":"screenshot"}`. Click **Pause** in the popup and run `read` again to see the command refused.
