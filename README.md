# Thirdfy plugin

Thirdfy for finance agents in Grok, Claude Code and Cursor. The plugin adds the Thirdfy MCP (`https://mcp.thirdfy.com/mcp`) and four skills:

- `first-trade`: check venue readiness, preview an order, place it, and handle a refused write.
- `credits-top-up`: read the agent's Credits balance in USD, see who pays for an action, and top up.
- `track-record`: prove a trading wallet's record and share its signed score.
- `thirdfy-rooms`: find a Thirdfy Room, read it, ask to join and answer with live sources. Rooms needs the address `https://mcp.thirdfy.com/mcp?toolsets=rooms`; the skill says how to add it.

When you add it, you sign in to Thirdfy and pick one agent. Start with Read and allow Trade once the previews look right. Thirdfy checks the agent's allowed venues and actions when it signs each order, and checks the dollar limits the owner set. Leverage and stop rules in a strategy are the model's to follow, not Thirdfy's.

Agent templates that run with this plugin are listed at https://thirdfy.com/templates. Create the agent from a template there, then pick that agent when you sign in.

## Layout

| Path | For |
| --- | --- |
| `skills/` | The skills, shared by every client. Real files, generated from the MCP's own skill text (`thirdfy-mcp` `src/mcp/skills/skillDocs.ts`, signed-in audience). |
| `.grok-plugin/plugin.json`, `agents/grok/mcp.json` | Grok and Grok Bot (grok.com/marketplace) |
| `.claude-plugin/plugin.json`, `agents/claude/.mcp.json` | Claude Code |
| `.cursor-plugin/plugin.json`, `agents/cursor/mcp.json` | Cursor |

The manifest fields follow Supabase's published plugin (github.com/supabase-community/supabase-plugin). Grok publishes no spec for `plugin.json`, so check each client with a real install before release.

## Not here yet

- Codex: Supabase's Codex manifest points to an app id from OpenAI's directory, which Thirdfy doesn't have. Codex users add the MCP URL themselves for now.
- A logo (`assets/logo.svg`) and the license choice, both needed for the Grok submission.

## Updating the skills

The skill text lives in thirdfy-mcp. After it changes there, regenerate `skills/` from that repo's `skillDocsFor("signed_in")` and bump `version` in each manifest.
