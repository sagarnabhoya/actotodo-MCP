# ActoToDoList plugins

This repository contains the public integration packages for ActoToDoList. All three use the [Acto MCP endpoint](https://mcp.actotodo.io/mcp). Each person signs in with their own Acto account and authorizes the connection. The available data and actions depend on that account's permissions.

| Platform | Directory | Submission |
| --- | --- | --- |
| ChatGPT | [chatgpt](chatgpt/SUBMISSION.md) | Upload the generated ZIP in the OpenAI Platform dashboard |
| Claude | [claude](CLAUDE-SUBMISSION.md) | Submit the MCP connector, then submit the GitHub plugin at path `claude` |
| Gemini | [gemini](gemini/README.md) | Register a Connected App in Google Connected Console and enter the listing and MCP details |

Use [the repository URL](https://github.com/sagarnabhoya/actotodo-MCP) and plugin path `claude` in Anthropic's portal. Use the [Claude README](https://github.com/sagarnabhoya/actotodo-MCP/tree/main/claude) for documentation. OpenAI accepts the ZIP and Google uses Connected Console. The subfolder links for those two are documentation links. Keep the hidden `.claude-plugin` folders and `claude/.mcp.json` when pushing. The root marketplace index also allows Claude Code installation using `/plugin marketplace add sagarnabhoya/actotodo-MCP` followed by `/plugin install actotodolist@acto-plugins`. The ZIP is generated locally with `powershell -NoProfile -File .\Build-ChatGPTPackage.ps1`. Keep reviewer credentials in the platform's approved private channel. The [review checklist](REVIEW.md) covers the demo account, test data, and checks that need a live client.

For help using Acto or disconnecting an app, use [Acto support](https://actotodo.io/privacy#contact). See the [privacy policy](https://actotodo.io/privacy) and [terms of service](https://actotodo.io/terms).

## Domain verification on the MCP host

When a platform requests verification at mcp.actotodo.io, configure the MCP service to serve the exact platform-issued challenge at the path in its submission guide. Check that an unauthenticated GET returns HTTP 200 with the expected body. A 401 means the verifier cannot read the challenge. Keep authentication enabled on `/mcp`.

On IIS, set `Mcp__Verification__GoogleConnectedApps` to Google's public verification JSON as a string and `Mcp__Verification__OpenAiAppsChallenge` to OpenAI's plain-text challenge when requested. Never put client secrets in these settings.

Keep private review materials in `review-artifacts/` and local credentials in `private/` or a secret manager. Both directories are ignored at the repository root. Check staged files before publishing.
