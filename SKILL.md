---
name: claude-wrapped
description: Use when someone says "claude wrapped", "/claude-wrapped", "my Claude Wrapped", "my year with Claude", "my year in Claude Code", or asks for a Spotify Wrapped style recap of how they used Claude. Reads their claude.ai data export (every chat, from every device) plus the Claude Code history on this computer (sessions, prompts, models, skills, tools, projects, hours), then builds a Wrapped-style story page with music, a guess-the-number quiz, a Claude personality, and a shareable 1080x1920 summary card, presented by AIS. Nothing is uploaded.
argument-hint: [path to claude.ai export manifest, zip, or folder] [--year 2026] [--name Alex] [--no-code]
---

# Claude Wrapped

One command turns a person's Claude history into a Spotify Wrapped style story: up to 23 full-screen slides with a soundtrack, then a share card they can save and post. Everything runs on their computer. No API key, no install, no upload.

It reads two sources:

- **The claude.ai data export.** The main source: claude.ai keeps chat history, so the export covers the whole year and every device the person used, including old work computers.
- **Claude Code session logs** on this computer. Added automatically when there are any (skip with `--no-code`). Claude Code keeps them only on the computer that ran them, and deletes them after 30 days by default, so on their own they rarely cover the year.

## Run it

1. Check Node is there (18 or newer):

   ```bash
   node --version
   ```

   If it's missing, tell them to install Node LTS from nodejs.org and stop.

2. Find their claude.ai export.
   - If they gave a path, use it. Any of these works: the `manifest-*.json`, a `conversations-*.zip` or `data-*.zip`, the folder the files were saved to, an unzipped folder, or `conversations.json`.
   - Otherwise look for one:

     ```bash
     node "<this skill folder>/scripts/wrapped.mjs" --find-export
     ```

     It prints the newest export in their Downloads folder (exit code 3 if there's none). Tell them which file you found and confirm before using it. It holds their private chats.
   - If there's no export yet, walk them through it, then wait:
     1. Open https://claude.ai/new#settings/data-privacy-controls/export-data (Settings > Privacy > Export data). It isn't available from the phone apps. On Team and Enterprise plans an owner may have to allow it.
     2. Under "Conversations from", choose **Custom**, from **January 1** to **today** (the last date it allows), and click Export.
     3. Anthropic emails a link that expires after 24 hours. Newer exports come as a `manifest-*.json` that lists several zips, each with its own link. Only `conversations-*.zip` (and `projects-*.zip`, for the Projects count) are needed. Save them in the same folder as the manifest.
   - If the export is a manifest whose zips aren't downloaded yet, the script says which file is missing. Each `export_url` in the manifest needs their claude.ai sign-in, so a plain download from the terminal won't work. Offer to open the links in their browser (`xdg-open`, `open`, or `start`), and remember a link can stop working once it's been used.
   - If they'd rather not export, or don't use the Claude app, run without `--chat`. The Wrapped is then built from the Claude Code logs on this computer only, and the script says so.

3. Build the Wrapped. Pass any other arguments they gave (`--year`, `--name`). The script prints progress to stderr and the finished page path to stdout, then opens the page in their browser.

   ```bash
   node "<this skill folder>/scripts/wrapped.mjs" --chat "<export path>"
   ```

   - Big Claude Code histories take a minute or two (about 2 minutes for 30 GB). Run it in the background if your harness allows, and tell them it's scanning.
   - `--no-code` leaves out the Claude Code logs on this computer. `--no-open` skips opening the browser. `--out <dir>` changes where files go (default `~/claude-wrapped/`).
   - `--year 2025` builds an earlier year if their history reaches back that far.
   - If it says it couldn't read the export, it still builds from the Claude Code logs when there are any. Tell them what failed.

4. Read the JSON written next to the page (`claude-wrapped-<year>.json`) and give them a short teaser, without spoiling the reveals: their hours, top model, and that a personality is waiting at the end. Then give the page path and tell them to turn the sound on and tap through.

5. If `coverage.partial` is true in the JSON, tell them in one line: Claude Code deletes sessions older than 30 days by default, so the Claude Code part of their Wrapped starts on `coverage.codeFirstDay`; their chats still cover the whole year. Adding `"cleanupPeriodDays": 400` to `~/.claude/settings.json` keeps a full year of Claude Code for next time. Don't change their settings for them unless they ask. Claude Code used on other computers isn't in the export and can't be recovered from claude.ai.

## What's in the story

Cover, first prompt of the year (typed out), days active as twelve little calendars with the longest streak, a guess-the-hours quiz, hours with Claude, prompts and words (as a shelf of novels), top model reveal, top projects, the Claude app (chats, messages, artifacts, projects, files, longest chat; only with an export), most-played skills, Claude's toolbox, use-case "genres", languages, the Claude clock (peak hour and a time-of-day label), the biggest day, the receipts (please, thank you, "You're absolutely right", Esc presses), the API-price value of the year, a top-percent estimate, the Claude personality (12 types plus a four-letter code), and the share card.

Slides without data are skipped. The export carries no models, tools, or token counts, so the model, skills, tools, languages, value, and top-percent slides come only from Claude Code logs. A chat-only Wrapped (`--no-code`, or no Claude Code on this computer) skips them.

Controls: tap the right side to go forward, the left side to go back, press and hold to pause. Arrow keys, space, `p` (pause), and `m` (mute) work on desktop. `?mute=1` on the URL starts muted. `?demo=1` shows sample data.

## Privacy

- The scan reads the export files they point it at, plus `~/.claude/projects/**.jsonl`, `~/.claude/history.jsonl`, and `~/.claude/stats-cache.json` (or `CLAUDE_CONFIG_DIR` if set) unless `--no-code` is passed. Nothing leaves the machine. The export itself is downloaded by them, in their browser.
- The page shows the first prompt of the year, project folder names, and the title of their longest chat. The share card never shows prompt text, project names, or chat titles, so it's safe to post.
- Say so if they ask whether it's safe to share.

## Files

- `scripts/wrapped.mjs`: walks the history, runs the scan on worker threads, merges the chat export, computes the stats, writes the JSON and the page.
- `scripts/scan-worker.mjs`: parses Claude Code transcripts (models, tools, skills, slash commands, MCP, languages, use cases, receipts, active time).
- `scripts/chat-export.mjs`: reads the claude.ai export (the new manifest and per-category zips, the older single `data-*.zip`, a folder, or `conversations.json`) into the same shape, and finds the newest one for `--find-export`.
- `scripts/common.mjs`: the scoring rules both readers share (genres, receipts, word counts).
- `assets/template.html`: the story player, music engine, and share card. The data and the AIS logos are inlined into it, so the output is one self-contained HTML file.
- `assets/ais-logo-on-*.png`: the AIS horizontal lockup for the "Presented by" footer. Never recolor it or add effects.

## Estimates

- Hours are wall-clock time with Claude actively working or being prompted, with gaps over 10 minutes cut. Parallel sessions and chats are counted once, and the "Claude logged X hours" line shows the summed total.
- Value uses Anthropic list prices per model on Claude Code token counts. Chats add nothing to it, since the export has no token counts. It isn't what a subscriber paid, and the slide says so.
- The top percent comes from a log-normal fit to Anthropic's published Claude Code figure (about $13 per active day on average, under $30 for 90% of users). It's an estimate, and the slide footnote says that too.
- The claude.ai export format isn't published. The reader accepts both layouts seen so far (one `data-*.zip` with `conversations.json` and `projects.json`; or a `manifest-*.json` with `conversations-NNN.zip` and `projects-NNN.zip`, where projects are `projects/<id>.json`) and both message shapes (a `text` field and `content` blocks). If a real export reads as zero chats, check its `conversations.json` against `chat-export.mjs`.
