---
name: changelog
description: Update CHANGELOG.md in the project root with bullets for work done, grouped under date headings. Run manually before merging a branch or pull request.
disable-model-invocation: true
---

# Update the changelog

Keep `CHANGELOG.md` in the repo root, newest date first, one `## YYYY-MM-DD` heading per date with bullets beneath.

## Format

```markdown
# Changelog

## 2026-12-18
- Add Vitest to the tech stack, with config and test scripts
- Add NestJS backend skeleton with `GET /health`

## 2026-12-17
- Add spec for roadmap 0.1 backend skeleton
```

## Steps

1. Run `git status --short`. If there are uncommitted changes, mention them and ask whether to commit first. Don't include uncommitted work.
2. Check whether `CHANGELOG.md` exists.
3. **If it does not exist (first run):** build it from history.
   - Run `git log main --no-merges --reverse --format='%ad|%h|%s' --date=short`.
   - Group commits by date, newest date first.
   - Write one bullet per meaningful change, in plain words and present tense. Combine commits that are the same change, and skip pure merge commits.
4. **If it exists:** add only what is new.
   - Find the newest date heading in the file.
   - Find commits not yet covered: `git log --no-merges --format='%ad|%h|%s' --date=short` on the current branch, since the newest date heading (re-check that date for commits already listed).
   - Add bullets under the matching date heading, creating a new heading at the top for a new date. Never duplicate an existing bullet or rewrite older entries.
5. Write bullets about what changed for the project (feature, fix, spec, docs, tooling), not file lists or commit hashes. Reference the roadmap item when there is one, such as "(roadmap 0.1)".
6. Show the user the diff of `CHANGELOG.md`. Don't commit unless asked. If the user wants it committed, make it a separate commit such as "Update changelog".

## Rules

- Dates come from git commit dates, not from today's date, except for work in this session that is already committed.
- Keep bullets short: one line each.
- Don't change anything except `CHANGELOG.md`.
