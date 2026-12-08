# Claude Wrapped

Your year with Claude, told like Spotify Wrapped. Type `/claude-wrapped` in Claude Code, and it turns your claude.ai data export and the Claude Code history on your computer into a story: your hours, top model, most-played skills, your biggest day, the receipts, and your Claude personality, with its own music and a share card at the end.

Presented by AIS. An unofficial fan project, not affiliated with Anthropic or Spotify.

![Claude Wrapped slides: cover, hours, top model, receipts, personality, and the share card](docs/hero.jpg)

## What you'll get

Up to 23 full-screen slides you tap through like a story, with a soundtrack that builds as the reveals get bigger. These screenshots use sample data from a made-up user, so yours will show your own numbers.

| | | | |
|:---:|:---:|:---:|:---:|
| <img src="docs/cover.jpg" width="180" alt="Cover slide"> | <img src="docs/first-prompt.jpg" width="180" alt="Your first prompt of the year"> | <img src="docs/days.jpg" width="180" alt="Days active as twelve calendars"> | <img src="docs/hours.jpg" width="180" alt="Hours with Claude"> |
| Cover | First prompt | Days active | Hours (after a quiz) |
| <img src="docs/top-model.jpg" width="180" alt="Top model reveal"> | <img src="docs/skills.jpg" width="180" alt="Most-played skills"> | <img src="docs/receipts.jpg" width="180" alt="The receipts"> | <img src="docs/personality.jpg" width="180" alt="Claude personality"> |
| Top model | Top skills | The receipts | Your personality |

Along the way it also covers your top projects, Claude's toolbox, your genres, languages, your Claude clock, your biggest day, what your year would have cost at API prices, and roughly where you rank.

At the end you get a 1080x1920 share card in four colors. It leaves out your prompts and project names, so it's safe to post.

| | | | |
|:---:|:---:|:---:|:---:|
| <img src="docs/card-1.jpg" width="180" alt="Share card, orange"> | <img src="docs/card-2.jpg" width="180" alt="Share card, purple"> | <img src="docs/card-3.jpg" width="180" alt="Share card, dark"> | <img src="docs/card-4.jpg" width="180" alt="Share card, pink"> |

## Install

You need [Claude Code](https://claude.com/claude-code) and Node 18 or newer (`node --version`; get it at [nodejs.org](https://nodejs.org)).

**Easiest:** open Claude Code and paste this:

```
Install the skill from https://github.com/nateherkai/claude-wrapped into my ~/.claude/skills/claude-wrapped folder
```

**Or do it yourself:**

Mac or Linux:

```bash
git clone https://github.com/nateherkai/claude-wrapped ~/.claude/skills/claude-wrapped
```

Windows (PowerShell):

```powershell
git clone https://github.com/nateherkai/claude-wrapped "$env:USERPROFILE\.claude\skills\claude-wrapped"
```

## Run

### 1. Export your year from claude.ai

claude.ai keeps your chat history, so the export covers the whole year and every computer you used, including old work machines.

1. Open [claude.ai > Settings > Privacy > Export data](https://claude.ai/new#settings/data-privacy-controls/export-data). It can't be done from the phone apps. On Team and Enterprise plans an owner may need to allow exports first.
2. Under "Conversations from", choose **Custom**, from **January 1** to **today**, and click **Export**.
3. Anthropic emails you a download link. It expires after 24 hours, so download right away. Newer exports come as a `manifest-*.json` that lists several zips, each with its own link: you only need `conversations-000.zip` (and `projects-000.zip` for your Projects count). Save them in the same folder as the manifest. You don't need to unzip anything.

### 2. Build your Wrapped

Start a new Claude Code chat and type:

```
/claude-wrapped
```

Claude finds the export in your Downloads folder, checks it with you, adds the Claude Code history on this computer, builds the page, and opens it in your browser. Turn the sound on and tap through. At the end, pick a color and save your card.

You can also run it without Claude:

```bash
node ~/.claude/skills/claude-wrapped/scripts/wrapped.mjs --chat ~/Downloads/manifest-....json
```

`--chat` takes the manifest, any of the export zips, the folder they're in, or the older single `data-*.zip`. Other options: `--year 2025`, `--name Alex`, `--no-code` (leave out Claude Code on this computer), `--find-export` (print the newest export in Downloads), `--out <folder>`, `--no-open`.

No export? It still runs from your Claude Code history alone, but that only covers this computer and, by default, the last 30 days.

The page is saved to `~/claude-wrapped/claude-wrapped-<year>.html`. It's one file, so you can open it again any time.

The export doesn't include models, tools, or token counts, so the model, skills, tools, languages, value, and top-percent slides come from Claude Code on this computer. Claude Code used on other computers isn't in the export.

The export format isn't published, so if your export reads as zero chats, the script prints what it found. Please open an issue with that output (not your chats).

## Privacy

Everything runs on your computer and nothing is uploaded. The page shows your first prompt of the year, your project folder names, and your longest chat's title. The share card leaves all of those out, so it's safe to post.

## Want a full year next time?

Your chats are covered by the export, but Claude Code deletes sessions older than 30 days by default. To keep a whole year of Claude Code, add this to `~/.claude/settings.json`:

```json
{ "cleanupPeriodDays": 400 }
```

## License

MIT. The AIS logo in `assets/` is a trademark of AI Automation Society and isn't covered by the license.
