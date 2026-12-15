# Submit ActoToDoList to ChatGPT

1. From the repository root, run `powershell -NoProfile -File .\Build-ChatGPTPackage.ps1`. The upload ZIP is `dist/actotodolist-chatgpt-1.2.1.zip`.
2. Select the organization and project that will own the plugin in OpenAI Platform. Complete developer verification and upload the ZIP from **Plugins**. Confirm the listing imports its icon, support and policy links, planning skill, and five positive and three negative review cases.
3. In **MCPs**, complete OAuth setup and scan the tools. The package selects Client ID Metadata Documents (CIMD) for automatic registration with the Acto OAuth issuer. If discovery, authorization, or token exchange fails, compare the exact client metadata URL and callback shown by OpenAI with the Acto issuer configuration. When an extra value is required, use `ACTO_MCP_METADATA_URLS` or `ACTO_MCP_DCR_REDIRECT_URIS` in the Acto web/OAuth service, respectively, then redeploy and retest. Confirm the callback is accepted for the client actually used by the draft.
4. Serve the challenge from the HTTPS origin specified by OpenAI at `/.well-known/openai-apps-challenge`. The response body needs to be the exact plain-text token issued for this draft.
5. Sign in with the seeded Acto review account. Run the imported cases, record the walkthrough, and supply its reviewer-accessible URL. Enter the reviewer's credentials and sign-in steps privately in **Review details**.
6. Resolve blocking findings, submit for review, and publish after approval.

The ZIP contains plugin.json, mcp.json, the icon and the skill. Keep this guide outside the ZIP.

The portable MCP schema and OpenAI's upload format differ on the server-level `extensions` property. Keep the OpenAI OAuth block for this ZIP and verify it using the Plugins dashboard.

See the [submission guide](https://developers.openai.com/plugins/deploy/submission), [authentication reference](https://developers.openai.com/plugins/build/auth), and [submission error reference](https://developers.openai.com/plugins/deploy/submission-errors).
