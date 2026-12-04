"""Checks installation paths in INSTALL.md and translations."""

import pathlib
import re
import unittest


ROOT = pathlib.Path(__file__).resolve().parents[1]


class ClaudeCodeUpdateTest(unittest.TestCase):
    def test_marketplace_refresh_is_paired_with_plugin_update(self):
        # `claude plugin marketplace update` refreshes only the marketplace
        # listing; the installed copy stays at its old version until
        # `claude plugin update` runs, so the docs must never offer the first alone.
        translations = sorted((ROOT / ".github/install").glob("INSTALL.*.md"))
        self.assertTrue(translations, "No translated installation guides found")
        for path in [ROOT / "INSTALL.md", *translations]:
            with self.subTest(file=path.name):
                skill = "clarity-mode" if path.name == "INSTALL.md" else "i-have-adhd"
                text = path.read_text(encoding="utf8")
                refresh = f"claude plugin marketplace update {skill}"
                update = f"claude plugin update {skill}@{skill}"
                self.assertIn(update, text)
                for block in re.split(r"\n[^\S\n]*\n", text):
                    if refresh in block:
                        self.assertIn(update, block)


class ZedInstallPathTest(unittest.TestCase):
    def test_zed_install_paths(self):
        translations = sorted((ROOT / ".github/install").glob("INSTALL.*.md"))
        self.assertTrue(translations, "No translated installation guides found")
        for path in [ROOT / "INSTALL.md", *translations]:
            with self.subTest(file=path.name):
                skill = "clarity-mode" if path.name == "INSTALL.md" else "i-have-adhd"
                text = path.read_text(encoding="utf8")
                marker = "<summary><strong>Zed</strong></summary>"
                self.assertIn(marker, text)
                section = text.split(marker, 1)[1]
                self.assertIn("</details>", section)
                section = section.split("</details>", 1)[0]

                self.assertNotIn("~/.config/zed/skills", section)
                self.assertIn(
                    "mkdir -p ~/.agents/skills\n"
                    f"cp -R {skill}/skills/{skill} ~/.agents/skills/",
                    section,
                )
                self.assertIn(f"~/.agents/skills/{skill}", section)


class GrokInstallPathTest(unittest.TestCase):
    def test_grok_install_commands(self):
        text = (ROOT / "INSTALL.md").read_text(encoding="utf8")
        marker = "<summary><strong>Grok (<code>grok</code>)</strong></summary>"
        self.assertIn(marker, text)
        section = text.split(marker, 1)[1]
        self.assertIn("</details>", section)
        section = section.split("</details>", 1)[0]

        self.assertIn("grok plugin install brandonhzen/clarity-mode --trust", section)
        self.assertIn("grok plugin enable clarity-mode", section)
        self.assertIn("grok plugin update clarity-mode", section)
        self.assertIn("grok plugin uninstall clarity-mode --confirm", section)
        self.assertIn("/clarity-mode", section)
        self.assertIn("~/.grok/AGENTS.md", section)
        self.assertIn("~/.grok/rules/clarity-mode.md", section)
        self.assertNotIn("~/.claude/.clarity-mode-always", section)


class CopilotInstallPathTest(unittest.TestCase):
    def test_copilot_personal_skill_paths(self):
        translations = sorted((ROOT / ".github/install").glob("INSTALL.*.md"))
        self.assertTrue(translations, "No translated installation guides found")

        for path in [ROOT / "INSTALL.md", *translations]:
            with self.subTest(file=path.name):
                skill = "clarity-mode" if path.name == "INSTALL.md" else "i-have-adhd"
                text = path.read_text(encoding="utf8")
                owner = "brandonhzen" if skill == "clarity-mode" else "ayghri"
                command = f"npx skills add {owner}/{skill} -a github-copilot -g"
                self.assertIn(command, text)
                command_index = text.index(command)
                section_start = text.rfind("<details>", 0, command_index)
                section_end = text.index("</details>", command_index)
                self.assertNotEqual(-1, section_start)
                section = text[section_start:section_end]

                self.assertIn("~/.copilot/skills/", section)
                self.assertIn("~/.agents/skills/", section)
                self.assertNotIn("~/.claude/skills/", section)


if __name__ == "__main__":
    unittest.main()
