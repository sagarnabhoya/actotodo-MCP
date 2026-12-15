# Submit acto todo to Claude

## MCP connector

Open the [Claude developer portal](https://claude.ai/directory/manage) and open the existing [acto todo listing](https://claude.ai/directory/acto-todo) from its submission detail page. Connect `https://mcp.actotodo.io/mcp` and sign in with an Acto account. Review the synced tools, titles, and read/write annotations in the portal.

| Field | Value |
| --- | --- |
| Name | acto todo |
| One-liner | Review My Day, find tasks, and update work in your acto todo account. |
| Description | Connect your Acto account to find tasks, review My Day and your calendar, and check habits. Create tasks in a chosen list, add subtasks and comments, or mark work complete from a conversation. Manage personal notes and owned lists, confirm individual deletions and export list or Day Wrap PDFs. |
| Category | Productivity |
| Documentation | https://actotodo.io/support/mcp |
| Privacy policy | https://actotodo.io/privacy |
| Support contact | info@actotodo.io |
| Icon | https://actotodo.io/icon-192.png |
| Account requirement | An existing acto todo account |
| Tool access | Read and write |

Check the synced inventory against the deployed catalog. There are 27 base tools, including list_notes, get_note, create_note, update_note, delete_note, create_list, update_list, delete_list and delete_task. Test each with disposable data. Follow Anthropic's reviewer credential instructions if it asks for access. Submit the connector listing for review. See [Anthropic's connector submission guide](https://claude.com/docs/connectors/building/submission).

## Prompt names

After deploying the MCP host, verify these names against the connected server in the portal. The [public catalog](https://mcp.actotodo.io/catalog.json) lists descriptions and optional arguments. Test retrieval with a disposable account before submitting changes.

- `plan_my_day` — Build a realistic plan around My Day and calendar commitments.
- `daily_standup` — Draft a short update for one list or My Day.
- `weekly_review` — Compare scheduled work with current task status and plan what carries over.
- `prioritize_tasks` — Rank pending tasks with reasons and flag unclear deadlines.
- `overdue_review` — Find missed deadlines and propose a recovery plan.
- `break_down_task` — Turn one existing task into a proposed checklist.
- `meeting_to_tasks` — Turn a meeting note into decisions, owners and proposed tasks.
- `brain_dump` — Organize rough ideas into tasks and a reference note.
- `project_planner` — Draft a list and milestones for a project goal.
- `day_wrap` — Summarize My Day and offer the original Acto PDF.
- `habit_review` — Review active habits, targets and current streaks.
- `team_workload` — Summarize open assignments and unassigned tasks in one shared list.
- `summarize_note` — Extract key points, decisions and unanswered questions from a personal note.
- `organize_notes` — Review note titles and propose pinning, renaming or archiving.
- `note_to_tasks` — Convert one note into a proposed task list while preserving the original.

## Connector refresh for server 1.2.1

Edit the existing listing. Under Listing choose Add custom icon URL and paste the icon above. Check its preview. Use the deployed [catalog](https://mcp.actotodo.io/catalog.json) to verify the exact enabled inventory before submitting. Use the existing OAuth connection and refresh discovery. The plugin bundle version is independent of the connector.

**Base tools (27)**

add_list_member, add_subtask, add_task_comment, complete_task, create_list, create_note, create_task, delete_list, delete_note, delete_task, find_tasks, get_calendar, get_day_wrap_html, get_day_wrap_pdf, get_list_pdf, get_my_day, get_note, get_task, list_habits, list_lists, list_members, list_notes, log_habit, set_task_my_day, update_list, update_note, update_task

**Optional tools (up to 35 total)**

- Shared notes (recipient opt-in, read only) ? list_shared_notes, get_shared_note
- List types — get_list_types, change_list_type
- Issue metadata ? get_issue_details, save_issue_details
- Issue workflow ? get_issue_workflow, change_issue_workflow

**Prompt names (15 unchanged)**

brain_dump, break_down_task, daily_standup, day_wrap, habit_review, meeting_to_tasks, note_to_tasks, organize_notes, overdue_review, plan_my_day, prioritize_tasks, project_planner, summarize_note, team_workload, weekly_review

**Suggested listing text with all options enabled**

Review your day, organize tasks and notes, and export list or Day Wrap PDFs. Read shared notes you have enabled for connected apps. Track software issues, move work through review and QA, check blockers and attach development links. Changes respect your Acto account permissions.

## Plugin bundle

1. Run `claude plugin validate ./claude --profile directory` from the repository root. The plugin manifest declares MIT for this plugin only.
2. Connect a GitHub account with push access to the new repository in the Claude developer portal.
3. Choose **Plugin bundle**. Enter the new repo and set **Plugin path** to `claude`. The manifest, connector reference, skill, and listing README are inside that folder.
4. Validate, complete the listing and data handling questions, and submit. Use the same MCP URL in both submissions so Claude can associate the bundle with the connector.
5. Make the repository public before publishing the approved bundle. Claude accepts a private repository during validation and review when the required GitHub access and source upload permission are in place.

Optional local check if Claude Code is installed is `claude plugin validate ./claude`. See [Anthropic's plugin submission guide](https://claude.com/docs/plugins/submit) and [pre-submission checklist](https://claude.com/docs/plugins/pre-submission-checklist).
