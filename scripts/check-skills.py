#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.10"
# dependencies = ["PyYAML>=6,<7"]
# ///
"""Validate skill YAML, explicit activation, names, and portable Markdown links.

Run with `uv run scripts/check-skills.py [repository-root]`.
Reuses Interface First's local link/heading checker. Does not validate external
URLs, instruction quality, or actual host/agent behavior.
"""

import argparse
import importlib.util
import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

import yaml


REPOSITORY = Path(__file__).resolve().parents[1]
LINK_SPEC = importlib.util.spec_from_file_location(
    "skill_link_checks", REPOSITORY / "skills/interface-first/scripts/check-links.py"
)
LINK_CHECKS = importlib.util.module_from_spec(LINK_SPEC)
LINK_SPEC.loader.exec_module(LINK_CHECKS)


class UniqueKeyLoader(yaml.SafeLoader):
    """Reject duplicate keys instead of silently overriding invocation policy."""

    def construct_mapping(self, node, deep=False):
        keys = set()
        for key_node, _ in node.value:
            key = self.construct_object(key_node, deep=deep)
            if not isinstance(key, str) or key in keys:
                raise yaml.constructor.ConstructorError(
                    None, None, "expected unique string keys", key_node.start_mark
                )
            keys.add(key)
        return super().construct_mapping(node, deep=deep)


def read_mapping(source, errors, frontmatter=False):
    try:
        text = source.read_text()
        if frontmatter:
            match = re.match(r"\A---\r?\n(.*?)\r?\n---(?:\r?\n|\Z)", text, re.S)
            if not match:
                errors.append(f"{source}: missing YAML frontmatter")
                return {}
            text = match.group(1)
        data = yaml.load(text, Loader=UniqueKeyLoader)
        if not isinstance(data, dict):
            errors.append(f"{source}: expected a YAML mapping")
            return {}
        return data
    except (OSError, yaml.YAMLError) as error:
        errors.append(f"{source}: {error}")
        return {}


def check(root):
    errors = []
    skills = root / "skills"
    folders = (
        sorted(p for p in skills.iterdir() if p.is_dir() and not p.name.startswith("."))
        if skills.is_dir()
        else []
    )
    if not folders:
        errors.append(f"{skills}: no skill folders found")
    for folder in folders:
        entrypoint = folder / "SKILL.md"
        metadata = read_mapping(entrypoint, errors, frontmatter=True)
        name = metadata.get("name")
        if (
            not isinstance(name, str)
            or not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name)
            or len(name) > 64
            or name != folder.name
        ):
            errors.append(f"{entrypoint}: name must match its lowercase kebab-case folder (max 64 characters)")
        description = metadata.get("description")
        if not isinstance(description, str) or not description.strip():
            errors.append(f"{entrypoint}: description must be a nonempty string")
        if metadata.get("disable-model-invocation") is not True:
            errors.append(f"{entrypoint}: disable-model-invocation must be the boolean true")
        config = folder / "agents/openai.yaml"
        host = read_mapping(config, errors)
        policy = host.get("policy")
        if not isinstance(policy, dict) or policy.get("allow_implicit_invocation") is not False:
            errors.append(f"{config}: policy.allow_implicit_invocation must be the boolean false")

    inputs = [root / name for name in ("AGENTS.md", "README.md", "docs", "skills") if (root / name).exists()]
    files, links, link_errors = LINK_CHECKS.check(inputs)
    errors.extend(link_errors)
    for source in sorted(files):
        for line in LINK_CHECKS.prose(source.read_text()):
            for match in re.finditer(r"!?\[[^\]]*\]\((<[^>]+>|[^\s)]+)(?:\s+\"[^\"]*\")?\)", line):
                raw = match.group(1).strip("<>")
                url = urlsplit(raw)
                if url.scheme == "file":
                    errors.append(f"{source}: local link must be relative: {raw}")
                    continue
                if url.scheme or url.netloc:
                    continue
                path = unquote(url.path)
                if Path(path).is_absolute() or path.startswith("~"):
                    errors.append(f"{source}: local link must be relative: {raw}")
    return len(folders), len(files), links, errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("root", nargs="?", type=Path, default=REPOSITORY)
    args = parser.parse_args()
    skills, files, links, errors = check(args.root)
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print(f"PASS: {skills} skills, consistent explicit-only policies, {files} Markdown files, {links} relative link paths/fragments")
    return 0


if __name__ == "__main__":
    sys.exit(main())
