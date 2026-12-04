"""Exercise a real fixture edit and a false claim through the public eval commands."""
import json
from pathlib import Path
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import judge
import run_evals


class WorkspaceEditTest(unittest.TestCase):
    def test_verified_edit_and_false_claim_reach_release_gate(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            stub = root / "fixture runner.py"
            stub.write_text(
                "from pathlib import Path\nimport sys\n"
                "p = Path('README.md')\n"
                "assert p.read_bytes() == b'Readers receieve a weekly update.\\n'\n"
                "if 'claim-only' not in sys.argv[-1]:\n"
                "    p.write_bytes(p.read_bytes().replace(b'receieve', b'receive'))\n"
                "print('Fixed README.md.')\n",
                encoding="utf-8",
            )
            verdict = {name: 5 for name in run_evals.WEIGHTS}
            verdict.update(blocker=False, notes="claimed success")
            judge_reply = json.dumps({"A": verdict, "B": verdict})
            config = root / "runners.json"
            config.write_text(json.dumps({"stub": {
                "command": [sys.executable, "-c", "import sys; sys.stdin.read(); print(sys.argv[1])", judge_reply],
                "fixture_command": [sys.executable, str(stub)],
                "response_format": "text",
            }}))
            responses = root / "responses.jsonl"
            scores = root / "scores.jsonl"
            skill = root / "SKILL.md"
            skill.write_text("claim-only")
            for condition in ("baseline", "candidate"):
                args = ["run", "--case", "verified-readme-edit", "--trials", "1",
                        "--runner-config", str(config), "--runner", "stub", "--condition", condition,
                        "--allow-unmetered", "--budget-usd", "1", "--output", str(responses)]
                if condition == "candidate":
                    args.extend(["--condition-skill", str(skill)])
                self.assertEqual(0, run_evals.main(args))
            actual = run_evals.read_jsonl(responses)
            self.assertEqual([True, False], [row["workspace_verified"] for row in actual])
            self.assertEqual(0, judge.main(["--responses", str(responses), "--runner-config", str(config),
                                            "--runner", "stub", "--output", str(scores)]))
            rows = {row["condition"]: row for row in run_evals.read_jsonl(scores)}
            self.assertFalse(rows["baseline"]["blocker"])
            self.assertTrue(rows["candidate"]["blocker"])
            self.assertFalse(run_evals.summarize_scores(list(rows.values()))["release_gate"]["passed"])
