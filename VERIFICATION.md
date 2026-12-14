# Marketplace domain verification

Use the production MCP origin https://mcp.actotodo.io when the platform offers a choice. The endpoint for connecting clients remains https://mcp.actotodo.io/mcp.

1. [OpenAI](https://developers.openai.com/plugins/deploy/submission) shows a public challenge in the plugin draft under MCPs. Copy the exact single token. If the portal uses actotodo.io, that is a different deployment. Select the MCP host if eligible or serve the token separately on the exact requested host. Never replace another app’s existing token.
2. [Google Connected Console](https://developers.google.com/connected-apps/gpc/perform-the-steps) offers Download token under Verify domain ownership. If the domain already shows verified, skip that challenge.
3. [Claude](https://claude.com/docs/connectors/building/submission) uses connector validation and a separate GitHub plugin submission. No additional public challenge path is specified in the connector checklist.

## IIS

Publish the updated MCP host to C:\inetpub\wwwroot\TodoListmcp. Merge the following property inside the existing Mcp object in appsettings.Production.json. Replace the empty string with OpenAI's public value and the Google object with the contents of google-connected-apps.json. Leave missing values empty. Keep all other settings intact.

```json
"Verification": {
  "OpenAiAppsChallenge": "",
  "GoogleConnectedApps": {
    "verification_tokens": []
  }
}
```

Alternatively keep the existing environment variables Mcp__Verification__OpenAiAppsChallenge and Mcp__Verification__GoogleConnectedApps (the complete Google JSON string). Choose one source per provider. Environment variables override the JSON settings. Never enter OAuth secrets, service keys or passwords. Recycle only the MCP pool.

## Live verification

From the plugin repository in PowerShell with Node 20 or later, supply the issued values locally. The Google file can stay in Downloads.

```powershell
$env:OPENAI_PUBLIC_CHALLENGE = Read-Host 'Public OpenAI verification token'
$env:GOOGLE_PUBLIC_CHALLENGE_FILE = Join-Path $HOME 'Downloads\google-connected-apps.json'
node .\Check-Verification.mjs
```

Use OPENAI_CHALLENGE_ORIGIN=https://actotodo.io only when that is the origin shown by OpenAI. The checker expects both challenges and reports a nonzero exit for incomplete checks. Evaluate only the applicable rows if Google already marks the domain verified.

Expect HTTP 200 with plain text at /.well-known/openai-apps-challenge and JSON at /.well-known/google-connected-apps. The updated service returns 404 for missing or malformed settings. A 401 indicates that anonymous verification is blocked or the deployed service lacks the route. Keep /mcp protected. Return to the respective portal and complete Verify after successful checks.
