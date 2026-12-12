# Submit ActoToDoList to Claude

## MCP connector

Open the [Claude developer portal](https://claude.ai/directory/manage) and choose **Submit new** and **MCP connector**. Connect `https://mcp.actotodo.io/mcp` and sign in with an Acto account. Review the synced tools, titles, and read/write annotations in the portal.

| Field | Value |
| --- | --- |
| Name | ActoToDoList |
| One-liner | Review My Day, find tasks, and update work in your ActoToDoList account. |
| Description | Connect your Acto account to find tasks, review My Day and your calendar, and check habits. Create tasks in a chosen list, add subtasks and comments, or mark work complete from a conversation. |
| Category | Productivity |
| Documentation | Use the public GitHub URL for [the Claude plugin README](claude/README.md) once the repository exists |
| Privacy policy | https://actotodo.io/privacy |
| Support contact | info@actotodo.io |
| Icon | [Acto icon](claude/assets/acto-icon.png) |
| Account requirement | An existing ActoToDoList account |
| Tool access | Read and write |

Test both access types with sample data. Follow Anthropic's reviewer credential instructions if it asks for access. Submit the connector listing for review. See [Anthropic's connector submission guide](https://claude.com/docs/connectors/building/submission).

## Plugin bundle

1. Run `claude plugin validate ./claude --profile directory` from the repository root. The plugin manifest declares MIT for this plugin only.
2. Connect a GitHub account with push access to the new repository in the Claude developer portal.
3. Choose **Plugin bundle**. Enter the new repo and set **Plugin path** to `claude`. The manifest, connector reference, skill, and listing README are inside that folder.
4. Validate, complete the listing and data handling questions, and submit. Use the same MCP URL in both submissions so Claude can associate the bundle with the connector.
5. Make the repository public before publishing the approved bundle. Claude accepts a private repository during validation and review when the required GitHub access and source upload permission are in place.

Optional local check if Claude Code is installed is `claude plugin validate ./claude`. See [Anthropic's plugin submission guide](https://claude.com/docs/plugins/submit) and [pre-submission checklist](https://claude.com/docs/plugins/pre-submission-checklist).
