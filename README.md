# Clarity Mode

Lead with the answer, show the evidence, and make the next step clear.

Clarity Mode is an opt-in response style for decisions, debugging, QA, and handoffs. Ask for a quick call or a full review. The skill keeps the requested depth and makes uncertainty and untested work visible.

## Use in Codex

For the short invocation `$clarity-mode`, copy the standalone skill from a checkout of this repo into your project. Run this from the project root, replacing the checkout path.

```sh
mkdir -p .agents/skills
cp -R /path/to/clarity-mode/skills/clarity-mode .agents/skills/
```

To install through the Codex plugin marketplace instead, run:

```sh
codex plugin marketplace add brandonhzen/clarity-mode --ref main
codex plugin add clarity-mode@clarity-mode
```

Start a new conversation in the project. Type `$` and select **Clarity Mode**, or invoke it directly with `$clarity-mode` (standalone) or `$clarity-mode:clarity-mode` (plugin). Try “Should we ship this experiment? What evidence would change your recommendation?” Say “normal mode” or “stop clarity mode” to switch back.

| Request | What the response should give you |
|---|---|
| “I’m back. Where did we leave this?” | The last verified result, the unresolved step, and its owner. |
| “Should we ship?” | A recommendation with the denominator, guardrails, and evidence that would change the call. |
| “Check all six surfaces.” | All six results, including any untested combinations. |
| “Why did this test fail?” | The observed failure, a confirmed cause if available, and the smallest diagnostic check. |

See the [response rules](skills/clarity-mode/SKILL.md), [installation and migration guide](INSTALL.md), and [evaluation guide](evals/README.md).

## Credits

Clarity Mode builds on [Ayoub G.’s i-have-adhd](https://github.com/ayghri/i-have-adhd), inspired by *The Adult ADHD Tool Kit* by J. Russell Ramsay and Anthony L. Rostain. The [translated guides](https://github.com/ayghri/i-have-adhd/tree/main/.github/readme) describe the upstream project.

[MIT license](LICENSE).
