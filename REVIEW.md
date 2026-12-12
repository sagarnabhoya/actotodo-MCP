# Live review checklist

## Prepare the review account

Use a dedicated Acto account with synthetic data and direct sign-in suitable for the platform's reviewers. Keep the account separate from real customer workspaces. Restore the sample data before handing it over.

| Sample | Initial state |
| --- | --- |
| Lists | `MCP Review` and `MCP Review Secondary` |
| `Review inbox` | Pending in `MCP Review` and visible in My Day on the day of testing (UTC) |
| `Review launch notes` | Pending in `MCP Review` |
| `Review release notes` | Pending in `MCP Review` |
| `Review follow-up` | Pending task with the same title in each list |
| `Review daily plan` | Active habit |
| Calendar fixture | One item visible in the next seven days |
| `Draft release checklist` and `Unsorted review item` | Absent before testing |

## Test each platform's preview

1. Start from the portal draft or preview, sign in with the Acto account, approve the requested permissions, and confirm the client returns to the connected state.
2. Check tool discovery. Run the read and write cases in [the ChatGPT manifest](chatgpt/plugin.json) and verify the result of each write in Acto. Verify that declining a write confirmation leaves the task unchanged.
3. Test with a second account in a separate client session and confirm it cannot see or change the review account's private tasks. Test reconnecting after removing the connection in Acto.
4. Test each tool enabled for public listing with sample data. Record the walkthrough for OpenAI and restore the sample data for reviewers.
5. Ask for a PDF of the `MCP Review` list and today's Day Wrap PDF. Open the returned files in your client and compare the same dates and status filters with Acto web. Verify original attachments and page breaks. If unsupported, the assistant should explain how to export from Acto without recreating the file.

The tooling in this repository targets the production Acto MCP endpoint. Portal verification challenges, accounts, and approval records belong to each platform's submission process.
