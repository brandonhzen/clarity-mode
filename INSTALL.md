# Install Clarity Mode

## Migrating from the earlier work edition

Install `clarity-mode@clarity-mode` using the Codex instructions below and choose **Clarity Mode** from the `$` picker in a new conversation. If you installed the previous fork as `i-have-adhd@i-have-adhd-work`, you can remove that plugin and marketplace after switching. Update saved prompts to use the new name.

For other integrations, use the new package and command listed for your host. If you opted into always-on behavior, rename the marker `.i-have-adhd-always` to `.clarity-mode-always` in the same host configuration directory. Pi and OMP also use `clarity-mode.json` for preferences and `--clarity` at startup. In a resumed Pi or OMP conversation, use `/clarity-mode on` to enable the renamed extension. The original project keeps its own settings.


<details>
<summary><strong>Antigravity (<code>agy</code>)</strong></summary>

### Install

```bash
agy plugin install https://github.com/brandonhzen/clarity-mode
```

### Verify

```bash
agy plugin list
```

### Update

```bash
agy plugin uninstall clarity-mode
agy plugin install https://github.com/brandonhzen/clarity-mode
```

### Uninstall

```bash
agy plugin uninstall clarity-mode
```

Or keep it installed and turn it off: `agy plugin disable clarity-mode`.

### Always-on (optional)

Add to `~/.gemini/GEMINI.md`:

```markdown
## Output style

Lead with the answer, decision, or next useful action. Include the evidence, relevant uncertainty, and every requested item. Number sequential steps. When the work is complete, give the result. Honor “normal mode” for the rest of the conversation.
```

</details>

<details>
<summary><strong>AstronClaw (custom skill)</strong></summary>

AstronClaw supports importing a Markdown file as a custom skill. This route uses
the existing `SKILL.md`; see its [official skills guide](https://github.com/iflytek/astronclaw-tutorial/blob/main/docs/guide/astronclaw/skills.md)
for the upload and management controls.

This procedure follows AstronClaw's documentation but has not been tested with
this skill. Check the exported instructions before enabling it.

### Install

1. Download the [canonical SKILL.md](https://raw.githubusercontent.com/brandonhzen/clarity-mode/main/skills/clarity-mode/SKILL.md) and save it as `SKILL.md`. Review its contents before uploading.
2. In AstronClaw, open **我的技能 (My skills)**, choose **新建 (New)**, and upload that `.md` file.
3. Check that the imported skill is named `clarity-mode`. Use **启用/禁用 (Enable/Disable)** to control its availability.

Only the skill Markdown is needed. Uploading sends that file to AstronClaw;
the repository's plugin manifests and hooks are not part of this setup.

### Verify and activate

Confirm `clarity-mode` appears in **My skills**. Use **下载 (Download)** to review
the imported instructions against the original skill, then enable it and try:

```text
Use the clarity-mode skill for this conversation. Explain how to create an empty Git repository in a new folder.
```

Check that the reply leads with the action and numbers the steps. This is a
manual check of the imported skill; a successful upload alone does not verify
that its response rules are being applied.

### Activation note

AstronClaw supports both explicit requests and automatic skill invocation.
Its guide does not specify whether it honors `disable-model-invocation: true`,
so use **Disable** when you do not want the skill available. There is no need
to rely on a `/clarity-mode` slash command.

The skill instructs the assistant to keep the style for the conversation until
you say `stop clarity mode` or `normal mode`. That instruction does not change the
platform toggle; disable the skill and start a new conversation for a fresh
session without it.

### Update

Download the latest canonical `SKILL.md`. If you customized the imported copy,
use **下载 (Download)** to keep a backup first. For a clean replacement, delete
the old `clarity-mode` entry, repeat the import, and run the verification prompt
in a new conversation.

### Uninstall

In **My skills**, select `clarity-mode` and choose **删除 (Delete)**, then start a
new conversation. To keep the imported copy for later, choose **Disable** instead.

</details>

<details>
<summary><strong>Claude Code</strong></summary>

### Install

```bash
claude plugin marketplace add brandonhzen/clarity-mode
claude plugin install clarity-mode@clarity-mode
```

Type `/clarity-mode`.

### Verify

```bash
claude plugin list
```

### Update

```bash
claude plugin marketplace update clarity-mode
claude plugin update clarity-mode@clarity-mode
```

The first command refreshes the marketplace listing. The second updates the installed plugin. Restart Claude Code to load it.

`claude plugin update` skips a plugin whose `version` has not changed. If you maintain a fork, bump `version` in `.claude-plugin/plugin.json` after you edit the rules.

### Uninstall

```bash
claude plugin uninstall clarity-mode
claude plugin marketplace remove clarity-mode
```

Or keep it installed and turn it off: `claude plugin disable clarity-mode`.

### Always-on (optional)

A `SessionStart` hook loads the full ruleset at the start of every session, no `/clarity-mode` needed:

```bash
touch ~/.claude/.clarity-mode-always
```

If you use a custom Claude configuration directory, create the flag there instead:

```bash
touch "$CLAUDE_CONFIG_DIR/.clarity-mode-always"
```

Back to on-demand:

```bash
rm ~/.claude/.clarity-mode-always
```

The default startup command requires Node on PATH. The skill can also be invoked directly. The hook emits the rules only when the flag file exists, so installing the plugin changes nothing by itself. "stop clarity mode" still turns it off for the current session.

</details>


<details>
<summary><strong>Codex</strong></summary>

### Install

```bash
codex plugin marketplace add brandonhzen/clarity-mode --ref main
codex plugin add clarity-mode@clarity-mode
```

In a new conversation, type `$` and choose **Clarity Mode**. The plugin registers the skill as `$clarity-mode:clarity-mode`.

For the standalone invocation `$clarity-mode`, run the following from the project where you want to use the skill. Replace the checkout path with your local clone.

```sh
mkdir -p .agents/skills
cp -R /path/to/clarity-mode/skills/clarity-mode .agents/skills/
```

Choose one installation method. Both require explicit invocation.

### Verify

```bash
codex plugin list
```

### Update

```bash
codex plugin marketplace upgrade clarity-mode
codex plugin remove clarity-mode
codex plugin add clarity-mode@clarity-mode
```

### Uninstall

```bash
codex plugin remove clarity-mode
codex plugin marketplace remove clarity-mode
```

### Persistent preference (optional)

Add the following sentence to the project’s `AGENTS.md` if everyone using that project wants the same default. Use your personal `~/.codex/AGENTS.md` for a personal default.

> At the start of a conversation, apply the installed Clarity Mode skill. Use its canonical rules, and honor a request to stop for the rest of the conversation.

Explicit invocation works without editing any global instructions.

</details>


<details>
<summary><strong>Grok (<code>grok</code>)</strong></summary>

Grok loads the repository's existing plugin and skill files; no separate Grok manifest is required. Install directly from GitHub, enable the plugin, then invoke the skill. Two Grok-only steps: `--trust` (hooks and skills stay inactive without it) and `grok plugin enable` (plugins stay off until enabled).

### Install

```bash
grok plugin install brandonhzen/clarity-mode --trust
grok plugin enable clarity-mode
```

Start a new Grok session and type `/clarity-mode`. Grok honors `disable-model-invocation: true`, so nothing applies until you invoke the skill or turn on always-on.

### Verify

```bash
grok plugin list
grok plugin details clarity-mode
```

Confirm `clarity-mode` is listed, enabled, and shows a skill plus hooks.

### Update

```bash
grok plugin update clarity-mode
```

### Uninstall

```bash
grok plugin uninstall clarity-mode --confirm
```

Or keep it installed and turn it off: `grok plugin disable clarity-mode`.

### Always-on (optional)

Add the block to `~/.grok/AGENTS.md`, or drop it in `~/.grok/rules/clarity-mode.md` (Grok loads both at session start):

```markdown
## Output style

Lead with the answer, decision, or next useful action. Include the evidence, relevant uncertainty, and every requested item. Number sequential steps. When the work is complete, give the result. Honor “normal mode” for the rest of the conversation.
```

</details>

<details>
<summary><strong>Gemini CLI</strong></summary>

Gemini CLI has no plugin marketplace, so there are two native routes: a **custom command** (opt-in, off until you invoke it) or an **extension** (always-on once installed). The command route matches this skill's default posture; pick it unless you want the rules on every session.

### Install (command, opt-in)

```bash
mkdir -p ~/.gemini/commands
curl -fsSL https://raw.githubusercontent.com/brandonhzen/clarity-mode/main/skills/clarity-mode/agents/gemini.toml \
  -o ~/.gemini/commands/clarity-mode.toml
```

Start a new session, type `/clarity-mode`. It stays on for that session.

### Install (extension, always-on)

```bash
gemini extensions install https://github.com/brandonhzen/clarity-mode
```

The extension loads `GEMINI.md`, which imports the full skill, so the rules apply from message one. `git` must be installed.

### Verify

```bash
gemini extensions list          # extension route
ls ~/.gemini/commands           # command route: clarity-mode.toml present
```

Or type `/` in a session and confirm `clarity-mode` is listed.

### Update

```bash
gemini extensions update clarity-mode    # extension route
# command route: re-run the curl above
```

### Uninstall

```bash
gemini extensions uninstall clarity-mode    # extension route
rm ~/.gemini/commands/clarity-mode.toml     # command route
```

</details>

<details>
<summary><strong>GitHub Copilot (VS Code and Copilot CLI)</strong></summary>

Copilot reads Agent Skills natively: the same `SKILL.md`, no conversion. It scans `.github/skills/`, `.claude/skills/`, and `.agents/skills/` in the project, and `~/.copilot/skills/` and `~/.agents/skills/` globally.

### Install

```bash
npx skills add brandonhzen/clarity-mode -a github-copilot        # this project
npx skills add brandonhzen/clarity-mode -a github-copilot -g     # all projects
```

Without the CLI, copy the skill folder into any directory Copilot scans:

```bash
git clone https://github.com/brandonhzen/clarity-mode
mkdir -p ~/.copilot/skills
cp -R clarity-mode/skills/clarity-mode ~/.copilot/skills/
```

### Verify

Type `/` in the chat input and confirm `clarity-mode` appears. Or:

```bash
npx skills list
npx skills ls -g    # if installed globally
```

### Update

```bash
npx skills update clarity-mode
```

Or re-copy the folder after `git pull`.

### Uninstall

```bash
npx skills remove clarity-mode
```

Or delete the `clarity-mode` folder from the skills directory it landed in.

### Activation note

Copilot respects `disable-model-invocation`: nothing applies until you invoke the skill, same as Claude Code (tested in [#60](https://github.com/ayghri/i-have-adhd/pull/60)).

### Always-on (optional)

Add the block below to `.github/copilot-instructions.md` in the project (Copilot reads it into every chat):

```markdown
## Output style

Lead with the answer, decision, or next useful action. Include the evidence, relevant uncertainty, and every requested item. Number sequential steps. When the work is complete, give the result. Honor “normal mode” for the rest of the conversation.
```

</details>


<details>
<summary><strong>Hermes</strong></summary>

### Install

```bash
hermes skills install brandonhzen/clarity-mode/skills/clarity-mode
```

Type `/clarity-mode`. The skill installs into `~/.hermes/skills/` and is exposed as a slash command at the next session start.

Prefer to browse first? Add this repo as a skill source (a "tap"), then search and install:

```bash
hermes skills tap add brandonhzen/clarity-mode
hermes skills search clarity
hermes skills install brandonhzen/clarity-mode/skills/clarity-mode
```

### Verify

```bash
hermes skills list
```

### Update

```bash
hermes skills update clarity-mode
```

### Uninstall

```bash
hermes skills uninstall clarity-mode
```

Or remove the tap too: `hermes skills tap remove brandonhzen/clarity-mode`.

### Always-on (optional)

Add to the `AGENTS.md` in your working directory (Hermes loads it per workdir), or to your persona `SOUL.md` for every session:

```markdown
## Output style

Lead with the answer, decision, or next useful action. Include the evidence, relevant uncertainty, and every requested item. Number sequential steps. When the work is complete, give the result. Honor “normal mode” for the rest of the conversation.
```

</details>

<details>
<summary><strong>Kimi Code CLI</strong></summary>

### Install

Start a Kimi Code session, then:

1. Run `/plugins`.
2. Press `Tab` to select the **Custom** tab.
3. Paste `https://github.com/brandonhzen/clarity-mode` and press `Enter`.
4. Choose **Trust and install**.
5. Run `/reload` or start a new session to activate.

The Clarity Mode rules load automatically at session start. To invoke the skill explicitly, use `/skill:clarity-mode:clarity-mode`.

### Update

`/plugins` in Kimi Code session, cursor to **Clarity Mode**, press `Enter`.

### Uninstall

`/plugins` in Kimi Code session, cursor to **Clarity Mode**, press `D`.


</details>

<details>
<summary><strong>OpenCode</strong></summary>

The plugin supports OpenCode V1 **1.18.29+** and V2. It registers the skill and `/clarity-mode` command, and adds optional always-on mode. Older V1 versions need an upgrade or the plugin from the previous skill release.

### Install

For OpenCode V2, install the package. OpenCode then tracks it for you: `Ctrl+R` in the plugin dialog checks for updates, `Ctrl+U` applies one, and from the CLI `opencode plugin check` / `opencode plugin update` do the same.

```bash
opencode plugin add github:brandonhzen/clarity-mode
```

Alternatively, from a clone — this is also the method for OpenCode V1, which does not load packages:

```bash
git clone https://github.com/brandonhzen/clarity-mode ~/.config/opencode/vendor/clarity-mode
mkdir -p ~/.config/opencode/plugins
cat > ~/.config/opencode/plugins/clarity-mode.js <<'EOF'
export { default } from '../vendor/clarity-mode/.opencode/plugins/clarity-mode.mjs';
EOF
```

For an existing V1 installation, keep the `plugin` entry in `opencode.json`. If switching to the loader above, remove that entry.

Start a new session and type `/clarity-mode`. The rules apply until you say `stop clarity mode` or `normal mode`.

#### Skill and command only (without always-on)

Alternatively, from a checkout, copy the skill and command into OpenCode's global directories:

```bash
mkdir -p ~/.config/opencode/skills/clarity-mode ~/.config/opencode/commands
cp skills/clarity-mode/SKILL.md ~/.config/opencode/skills/clarity-mode/SKILL.md
cp .opencode/command/clarity-mode.md ~/.config/opencode/commands/clarity-mode.md
```

### Verify

Start OpenCode, type `/`, and confirm `clarity-mode` appears in the command list.

### Update

For the package install, OpenCode does it: `Ctrl+R` (dialog) or `opencode plugin check` shows whether a newer commit exists, and `Ctrl+U` or `opencode plugin update` applies it.

For the clone install:

```bash
git -C ~/.config/opencode/vendor/clarity-mode pull
```

For the copy-based install, pull your checkout and re-copy the two files.

### Uninstall

Remove `~/.config/opencode/plugins/clarity-mode.js`. For the copy-based install, remove `~/.config/opencode/skills/clarity-mode/` and `~/.config/opencode/commands/clarity-mode.md`. For an existing V1 config-based install, remove its `plugin` entry.

### Always-on (optional)

Requires the plugin. The flag adds the complete ruleset to the system prompt on every turn:

```bash
touch ~/.config/opencode/.clarity-mode-always
```

`stop clarity mode` or `normal mode` is a conversational request. While the flag exists, OpenCode continues adding the rules to every turn. Remove the flag to stop injection in all sessions for this configuration:

```bash
rm ~/.config/opencode/.clarity-mode-always
```

If `XDG_CONFIG_HOME` is set, replace `~/.config` in these paths with that directory.

</details>

<details>
<summary><strong>Pi</strong></summary>

Pi discovers this repository as a native package: `extensions/` provides the session-persistent mode and `skills/` keeps the Agent Skills entry point available.

### Install

```bash
pi install https://github.com/brandonhzen/clarity-mode
```

Start a new Pi session. Toggle answer-first output for the current session:

```text
/clarity-mode
```

The footer shows `● CLARITY ON` while the mode is active. Run the command again to turn it off, or be explicit:

```text
/clarity-mode on
/clarity-mode off
stop clarity mode
```

Like the Claude Code hook, the extension adds the ruleset to the conversation once instead of rewriting the system prompt on every request, and adds it again after compaction drops it.

The existing Agent Skills command remains available as an alias:

```text
/skill:clarity-mode
```

Start a new Pi session with the mode enabled by default:

```bash
pi --clarity
```

### Verify

```bash
pi list
```

Confirm the GitHub package is listed, then type `/clarity-mode` and check that `● CLARITY ON` appears in the footer.

### Update

```bash
pi update https://github.com/brandonhzen/clarity-mode
```

Or update every unpinned Pi package with `pi update --extensions`.

### Uninstall

```bash
pi remove https://github.com/brandonhzen/clarity-mode
```

### Always-on (optional)

Create a flag in Pi's agent configuration directory:

```bash
touch ~/.pi/agent/.clarity-mode-always
```

The extension checks the flag at every new, resumed, forked, or reloaded session. A saved choice for the current session wins over this default, so `stop clarity mode` keeps that session disabled.

Back to on-demand:

```bash
rm ~/.pi/agent/.clarity-mode-always
```

### Config file (optional)

Create `~/.pi/agent/clarity-mode.json` in Pi's agent configuration directory:

```json
{
  "alwaysOn": true,
  "hideStatus": true
}
```

- `alwaysOn`: start every session with the rules active — same as the `.clarity-mode-always` flag file, which still works
- `hideStatus`: keep the `● CLARITY ON` status-bar entry hidden; the rules and the `/clarity-mode` command still work

Read once at extension startup, so restart Pi after changing it. A saved choice for the current session wins over `alwaysOn`, so `stop clarity mode` keeps that session disabled.

If `PI_CODING_AGENT_DIR` is set, put `.clarity-mode-always` in that directory instead. Run `/reload` or start a new session after changing the flag.

</details>


<details>
<summary><strong>Oh My Pi (OMP)</strong></summary>

### Install

```bash
omp plugin marketplace add brandonhzen/clarity-mode
omp plugin install --scope user clarity-mode@clarity-mode
```

Start a new OMP session and run `/clarity-mode` to toggle the mode.

### Update

```bash
omp plugin marketplace update clarity-mode
omp plugin upgrade --scope user clarity-mode@clarity-mode
```

### Uninstall

```bash
omp plugin uninstall --scope user clarity-mode@clarity-mode
omp plugin marketplace remove clarity-mode
```

</details>


<details>
<summary><strong>Qwen Code</strong></summary>

### Install

```bash
qwen extensions install brandonhzen/clarity-mode
```

Qwen Code supports the GitHub shorthand and installs the repository as a
native extension. The extension discovers the skill under `skills/`.

Type `/clarity-mode` to invoke the skill explicitly. Installing the extension
does not change output until the skill is invoked.

### Verify

```bash
qwen extensions list
```

Then start a new Qwen Code session and run:

```text
/skills
```

Confirm that `clarity-mode` appears in the list.

### Update

```bash
qwen extensions update clarity-mode
```

### Uninstall

```bash
qwen extensions uninstall clarity-mode
```

</details>

<details>
<summary><strong>Zed</strong></summary>

Zed's Agent reads Agent Skills natively using the same SKILL.md format without conversion. Note that Zed's older "Rules" have been replaced by Skills alongside AGENTS.md instructions.

### Install

In the Agent Panel, open the Skills manager and choose **Create skill from URL** (also in the command palette as `agent: create skill from url`), then paste:

```
https://github.com/brandonhzen/clarity-mode/blob/main/skills/clarity-mode/SKILL.md
```

Save it in **User** scope for every project, or **Project** scope for one. Then type `/clarity-mode` in the Agent Panel.

Prefer the filesystem? Clone the repo and drop the skill folder into your user skills directory:

```bash
git clone https://github.com/brandonhzen/clarity-mode
mkdir -p ~/.agents/skills
cp -R clarity-mode/skills/clarity-mode ~/.agents/skills/
```

### Verify

Open the Skills manager in the Agent Panel and confirm `clarity-mode` is listed. Or type `/` and confirm it appears.

### Update

Re-import from the same URL (overwrites), or re-copy the folder after `git pull`.

### Uninstall

Remove `clarity-mode` from the Skills manager, or delete `~/.agents/skills/clarity-mode`.

### Always-on (optional)

Add to your personal `~/.config/zed/AGENTS.md`:

```markdown
## Output style

Lead with the answer, decision, or next useful action. Include the evidence, relevant uncertainty, and every requested item. Number sequential steps. When the work is complete, give the result. Honor “normal mode” for the rest of the conversation.
```

</details>

<details>
<summary><strong>Cursor, Amp, and any other agent-skills harness</strong></summary>

Works with any harness that reads agent skills. Swap `-a <agent>` for yours.

### Install

```bash
npx skills add brandonhzen/clarity-mode                  # this workspace
npx skills add brandonhzen/clarity-mode -g               # all projects
npx skills add brandonhzen/clarity-mode -a cursor -y     # one agent only
npx skills add brandonhzen/clarity-mode -a opencode -y
```

New agent chat, type `/clarity-mode`.

Without the CLI, copy the skill folder into whatever path your agent scans:

```bash
git clone https://github.com/brandonhzen/clarity-mode
mkdir -p ~/.cursor/skills     # Cursor. Use .agents/skills for OpenCode, or your agent's own path
cp -R clarity-mode/skills/clarity-mode ~/.cursor/skills/
```

### Verify

```bash
npx skills list
npx skills ls -g    # if installed globally
```

### Update

```bash
npx skills update clarity-mode
npx skills update -g    # if installed globally
```

### Uninstall

```bash
npx skills remove clarity-mode
npx skills remove clarity-mode -g    # if installed globally
```

### Always-on (optional)

Paste this into your agent's persistent rules file. Cursor: **Settings → Rules → User Rules**, or a project rule under `.cursor/rules/` with `alwaysApply: true`. OpenCode: `~/.config/opencode/AGENTS.md`.

```markdown
## Output style

Lead with the answer, decision, or next useful action. Include the evidence, relevant uncertainty, and every requested item. Number sequential steps. When the work is complete, give the result. Honor “normal mode” for the rest of the conversation.
```
</details>


## How activation works

1. **Installed, not invoked.** In Claude Code, Qwen Code, Codex, and Grok, nothing happens until you invoke the skill explicitly. Claude Code, Qwen Code, and Grok honor `disable-model-invocation: true` in `SKILL.md`; Codex honors `policy.allow_implicit_invocation: false` in `agents/openai.yaml`. Other harnesses may load every skill's description at startup and activate the skill themselves.
2. **You invoke it explicitly.** Type `/clarity-mode` in Claude Code, Qwen Code, or Grok, or select **Clarity Mode** from the `$` picker in Codex. Rules stay on for that session. "stop clarity mode" or "normal mode" turns them off.
3. **You touch `~/.claude/.clarity-mode-always`** (Claude Code). A `SessionStart` hook loads the full ruleset from message one, every session.
4. **You add the always-on snippet above** (Grok, Codex, and other harnesses). Grok reads `~/.grok/AGENTS.md` and `~/.grok/rules/*.md`. Keeps the core rules in your agent's persistent context.

In Claude Code, Qwen Code, Codex, and Grok, no middle ground: if you did not turn it on, it is off.

## Troubleshooting

**`/clarity-mode` not in autocomplete.** Restart the agent. The plugin index is read at startup. On Grok, also run `grok plugin enable clarity-mode` and confirm the install used `--trust`.

**Always-on flag has no effect.** Update the plugin (`claude plugin marketplace update clarity-mode`, then `claude plugin update clarity-mode@clarity-mode`) and restart. Hooks are read at startup, and the flag needs the plugin version that ships `hooks/hooks.json`. Grok does not read `~/.claude/.clarity-mode-always`; put the always-on block in `~/.grok/AGENTS.md` or `~/.grok/rules/clarity-mode.md`.

**`claude plugin marketplace add` fails.** Use the `owner/repo` form. A local path must point at the repo root, not `.claude-plugin/`.

**`grok plugin install` does nothing visible.** Add `--trust`, then run `grok plugin enable clarity-mode`, then start a new session. Grok plugins stay off and untrusted until those two steps.

**Installed but replies still preamble.** Open a new session. If it still drifts, tighten the wording in `skills/clarity-mode/SKILL.md`.

**Want different rules.** Fork, edit `skills/clarity-mode/SKILL.md`, then swap your copy in:

```bash
claude plugin uninstall clarity-mode            # drop the upstream copy first:
claude plugin marketplace remove clarity-mode   # fork and upstream share both names
claude plugin marketplace add <your-username>/clarity-mode
claude plugin install clarity-mode@clarity-mode
```

Restart, then re-invoke `/clarity-mode`.

**Skill missing after `npx skills add`.** Start a new agent chat. Skills are indexed at session start. Confirm the folder landed where your agent scans (`~/.cursor/skills/` for Cursor, `.agents/skills/` for OpenCode) and that the frontmatter `name` matches the folder name.
