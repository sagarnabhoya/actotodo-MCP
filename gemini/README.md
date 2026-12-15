# acto todo for Gemini

Google publishes remote MCP integrations as Connected Apps. This folder contains the listing and icon for Google Connected Console. Developer access to the Connected Apps Platform is required. Google provides an [application for preview access](https://developers.google.com/connected-apps/).

## Listing fields

| Field | Value |
| --- | --- |
| Name | acto todo |
| Category | Productivity |
| Description | Review My Day, find tasks, check your calendar and habits, and update work in your acto todo account. |
| Icon | [Acto icon](assets/acto-icon.png) |
| Website | https://actotodo.io |
| Privacy policy | https://actotodo.io/privacy |
| Terms of service | https://actotodo.io/terms |
| MCP endpoint | https://mcp.actotodo.io/mcp |

### Capabilities

- Review the tasks you added to My Day
- Check calendar entries for a specific date range
- Review your habits and record a check-in

### Report tools

Enable `list_lists`, `get_list_pdf` and `get_day_wrap_pdf`. For a list PDF resolve the list first. For Day Wrap use the dedicated PDF tool. Attach the original file unchanged. Never regenerate a PDF from HTML or task data. If Gemini cannot present a PDF attachment, direct the user to Export PDF in Acto.

### Example prompts

- @acto todo show me the tasks on My Day.
- @acto todo find pending tasks with launch in the title.
- Show my calendar for the next seven days using acto todo.

## Configure, preview, and submit

1. Create the Connected App in Google Connected Console. Enter the listing fields, upload the icon, and enter the production MCP URL.
2. If the domain is unverified, download Google's file and serve its unmodified JSON at `https://mcp.actotodo.io/.well-known/google-connected-apps`. Confirm a direct HTTP 200, then verify in the console.
3. Set authorization to **Yes** and **User-delegated (Authorization Code)**. Select **Client ID metadata or Dynamic client registration** and let Google discover Acto's OAuth endpoints.
4. Copy the exact redirect URIs in the console's allowlist banner. Acto accepts the standard Google production, test and sandbox callback paths. For additional approved URLs on the Acto web/OAuth service in Coolify, merge them into the JSON array in `ACTO_MCP_DCR_REDIRECT_URIS`. Preserve existing extra entries, redeploy that service, and retry. The app-specific values can include production, sandbox, and test hostnames. Use the exact values Google displays. If Google uses a CIMD URL and Acto rejects that client ID, add the exact client metadata URL shown by Google to `ACTO_MCP_METADATA_URLS` and retest.
5. Authenticate with an Acto developer test account and sync tools. Select Gemini, the supported regions and languages, and review which tools to enable. Require confirmation for writes in the console.
6. Add Gemini preview testers with Gmail accounts, try the prompts and the [review checklist](../REVIEW.md), and share the dedicated, synthetic test-account details and instructions privately (disable 2FA only on this isolated reviewer account) with your Google representative. Select **Send for review** once preview works. Publish after approval.

The **Copy redirect URI** button in Gemini's custom connection is for that testing flow. If it rejects the callback, compare that exact URI with Acto's allowed callbacks for the client that Gemini is using. The published app has its own console-provided redirects.

See Google's [prerequisites](https://developers.google.com/connected-apps/gpc/prerequisites), [OAuth guide](https://developers.google.com/connected-apps/mcp/oauth), and [publishing steps](https://developers.google.com/connected-apps/gpc/perform-the-steps).

## Optional capabilities

When enabled on the server, reviewers can test issue metadata and explicitly authorized shared notes. Shared note access is read-only and requires both acceptance and recipient consent. Issue changes require task read and write access, list permissions and a plan that includes issue management.
