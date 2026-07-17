---
description: Create a spec file for modifying existing SkillBridge frontend/backend code
argument-hint: "Step number, slug, and short description e.g. 3 fix-tutor-search-filter 'search filter resets on tab switch'"
allowed-tools: Read, Write, Glob
---

You are a senior developer preparing to modify existing code in the
SkillBridge. Always follow the rules in AGENT.md.

User input: $ARGUMENTS

## Step 1 — Parse the arguments
From $ARGUMENTS extract:
1. `step_number` — zero-padded to 2 digits: 3 → 03, 11 → 11
2. `change_title` — human readable title in Title Case
   - Example: "Fix Tutor Search Filter"
3. `change_slug` — file safe slug
   - Lowercase, kebab-case
   - Only a-z, 0-9 and -
   - Maximum 40 characters
   - Example: fix-tutor-search-filter
4. `problem_statement` — the bug/behavior-change/refactor description
   the user gave, in their own words
5. `hint_files` — any files or folders the user pointed at (may be empty)
6. `constraints` — any explicit rules the user gave (may be empty)
7. `acceptance_criteria` — what "done" looks like, if the user gave it
   (may be empty)

If `step_number`, `change_slug`, or `problem_statement` cannot be
inferred, ask the user to clarify before proceeding. Do not guess
the problem statement — this must come from the user.

## Step 2 — Research the codebase
Read these before writing the spec, in order:
1. `AGENT.md` — roadmap, conventions, schema
2. `.opencode/specs/` — all existing specs, to check for conflicts or
   overlapping in-flight work
3. Any `hint_files` the user provided — read them fully, don't skim
4. If `hint_files` is empty or incomplete, use Glob/Read to locate the
   relevant routes, components, or modules based on the problem
   statement
5. Any file that calls, imports, or depends on the code identified
   above — you need to know what else could break

Check `AGENT.md` to confirm this area of the code isn't already
mid-change in another open spec. If it is, warn the user and stop.

Do not write the spec until you can describe, in your own words,
what the current code actually does. If you cannot determine this
confidently from the files available, stop and tell the user what's
missing rather than guessing.

## Step 3 — Write the spec
Generate a spec document with this exact structure: