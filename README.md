<p align="center">
  <img src="./logo.png" alt="i-have-adhd" width="140" />
</p>
<p align="center">
  <strong align="center">ADHD-friendly outputs. No ADHD diagnosis needed!</strong>
</p>
<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/ayghri/i-have-adhd?style=flat" alt="License"></a>
</p>

<p align="center">
  <strong title="English" aria-label="English">🇬🇧</strong> ·
  <a href=".github/readme/README.zh-CN.md" title="简体中文" aria-label="简体中文">🇨🇳</a> ·
  <a href=".github/readme/README.es.md" title="Español" aria-label="Español">🇪🇸</a> ·
  <a href=".github/readme/README.pt-BR.md" title="Português (Brasil)" aria-label="Português (Brasil)">🇧🇷</a> ·
  <a href=".github/readme/README.ja.md" title="日本語" aria-label="日本語">🇯🇵</a> ·
  <a href=".github/readme/README.vi.md" title="Tiếng Việt" aria-label="Tiếng Việt">🇻🇳</a> ·
  <a href=".github/readme/README.ko.md" title="한국어" aria-label="한국어">🇰🇷</a> ·
  <a href=".github/readme/README.fa.md" title="فارسی" aria-label="فارسی">🇮🇷</a> ·
  <a href=".github/readme/README.th.md" title="ภาษาไทย" aria-label="ภาษาไทย">🇹🇭</a> ·
  <a href=".github/readme/README.ar.md" title="العربية" aria-label="العربية">🇸🇦</a> ·
  <a href=".github/readme/README.fr.md" title="Français" aria-label="Français">🇫🇷</a>
</p>


## Codex work edition

This fork adapts [the original skill](https://github.com/ayghri/i-have-adhd) for debugging, experiment decisions, complete QA inventories, and handoffs. The examples use fictional work. See the [full response rules](skills/i-have-adhd/SKILL.md).

### Use in Codex

From the Codex CLI:

```bash
codex plugin marketplace add brandonhzen/i-have-adhd --ref main
codex plugin add i-have-adhd@i-have-adhd-work
```

Invoke `$i-have-adhd` for a conversation. If both the original and this fork are enabled, choose one to avoid duplicate skill names. The original and fork have distinct Codex marketplace names.

| Request | What the response should give you |
|---|---|
| “I’m back. Where did we leave this?” | The last verified result, the unresolved step, and its owner. |
| “Should we ship?” | A recommendation with the denominator, guardrails, and evidence that would change the call. |
| “Check all six surfaces.” | All six results, including any untested combinations. |
| “Why did this test fail?” | The observed failure, a confirmed cause if available, and the smallest diagnostic check. |

The [installation guide](INSTALL.md) includes the upstream integrations. Use this fork’s Codex instructions above for this edition. Translated guides describe upstream. The [evaluation guide](evals/README.md) explains the writable edit fixture and the distinction between historical results and this fork.

## Credits

Loosely based on *The Adult ADHD Tool Kit* by J. Russell Ramsay and Anthony L. Rostain. Adapted for how an LLM should respond, not how a human should organize their day.

## License

[MIT](LICENSE).

Star ⭐ if it saved you one scroll past one "Great question!"
