import importlib.util
import shutil
import tempfile
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("check_skills", ROOT / "scripts/check-skills.py")
CHECKER = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(CHECKER)


class SkillChecks(unittest.TestCase):
    def setUp(self):
        self.temporary = tempfile.TemporaryDirectory()
        self.addCleanup(self.temporary.cleanup)
        self.root = Path(self.temporary.name)
        self.skill = self.root / "skills/example"
        self.skill.mkdir(parents=True)
        self.entrypoint = self.skill / "SKILL.md"
        self.entrypoint.write_text(
            "---\nname: example\ndescription: A focused example.\n"
            "disable-model-invocation: true\n---\n# Example\n"
        )
        self.config = self.skill / "agents/openai.yaml"
        self.config.parent.mkdir()
        self.config.write_text("policy:\n  allow_implicit_invocation: false\n")

    def errors(self):
        return CHECKER.check(self.root)[3]

    def test_pack_relocation_preserves_sibling_links(self):
        sibling = self.root / "skills/companion"
        shutil.copytree(self.skill, sibling)
        entrypoint = sibling / "SKILL.md"
        entrypoint.write_text(entrypoint.read_text().replace("name: example", "name: companion"))
        with self.entrypoint.open("a") as file:
            file.write("Read [Companion](../companion/SKILL.md#example).\n")
        relocated = self.root / "another-project/installed-pack"
        shutil.copytree(self.root / "skills", relocated / "skills")
        self.assertEqual(self.errors(), [])
        self.assertEqual(CHECKER.check(relocated)[3], [])
        entrypoint.unlink()
        self.assertTrue(any("missing path ../companion/SKILL.md" in error for error in self.errors()))

    def test_detects_policy_mismatch_and_string_booleans(self):
        for value in ("true", '"false"'):
            with self.subTest(value=value):
                self.config.write_text(f"policy:\n  allow_implicit_invocation: {value}\n")
                self.assertTrue(any("must be the boolean false" in error for error in self.errors()))
        self.config.write_text("policy:\n  allow_implicit_invocation: false\n")
        self.entrypoint.write_text(self.entrypoint.read_text().replace(": true", ': "true"'))
        self.assertTrue(any("must be the boolean true" in error for error in self.errors()))

    def test_rejects_malformed_yaml_duplicate_keys_and_missing_config(self):
        for text in ("policy: [\n", "policy: {}\npolicy:\n  allow_implicit_invocation: false\n"):
            with self.subTest(text=text):
                self.config.write_text(text)
                self.assertTrue(self.errors())
        self.config.unlink()
        self.assertTrue(any("openai.yaml" in error for error in self.errors()))

    def test_rejects_wrong_name_and_empty_description(self):
        self.entrypoint.write_text("---\nname: other\ndescription: ''\ndisable-model-invocation: true\n---\n")
        errors = self.errors()
        self.assertTrue(any("name must match" in error for error in errors))
        self.assertTrue(any("description must be" in error for error in errors))

    def test_rejects_nonportable_local_links(self):
        target = self.root / "target.md"
        target.write_text("# Target\n")
        original = self.entrypoint.read_text()
        for path in (str(target), target.as_uri(), "~/target.md"):
            with self.subTest(path=path):
                self.entrypoint.write_text(original + f"[Target]({path})\n")
                self.assertTrue(any("local link must be relative" in error for error in self.errors()))

    def test_empty_pack_fails(self):
        shutil.rmtree(self.root / "skills")
        self.assertTrue(any("no skill folders" in error for error in self.errors()))


if __name__ == "__main__":
    unittest.main()
