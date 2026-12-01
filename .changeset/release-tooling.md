---
"@urban/agent-skills": patch
---

Add Changesets release automation with version pull requests, a changelog, and GitHub releases. Use pnpm for dependency management and keep the pack's VERSION file synchronized with package.json.

Add separate CI checks for skill frontmatter and authoring rules, including explicit activation metadata and portable local links.

Validate frontmatter with a TypeScript check-frontmatter script using Effect Schema and YAML, executed directly by Node.js with type stripping.
