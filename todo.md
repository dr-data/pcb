# OpenCode v2.6.7 Windows directory autocomplete bug fix

Goal: Permanently fix the `/cd` directory Tab-completion bug that appends `path.sep` (backslash on Windows) instead of `/`, producing malformed paths like `pcb\/` or `pcb/\`.

## Playbook steps (bug-fix)

1. [ ] Reproduce the bug on Windows via the driver skill
2. [ ] Binary-search the cause; form hypotheses, rule them out with runtime evidence
3. [ ] Plan the fix (architect if it crosses function boundaries)
4. [ ] Verify on the same surface (Windows)
5. [ ] Stage commits: failing repro first, fix on top
6. [ ] Run Opening a PR

## Implementation requirements from user

1. [ ] Check out exact v2.6.7 source
2. [ ] Inspect upstream issue #56109 and PRs #65675, #71005
3. [ ] Reproduce before modifying code
4. [ ] Fix directory insertion, completion, search and resolution
5. [ ] Consistent path separators throughout autocomplete pipeline
6. [ ] Account for local Windows + macOS clients on Windows servers
7. [ ] Preserve Windows drive roots, UNC paths, relative paths, POSIX filenames
8. [ ] Inspect other autocomplete functions for same defect
9. [ ] Add permanent regression tests
10. [ ] Build patched Windows executable (+ macOS client if needed)
11. [ ] Back up existing executable before installation
12. [ ] Preserve configs, plugins, sessions, auth, provider settings
13. [ ] Verify installed executable and running server versions
14. [ ] Perform actual interactive TUI testing on Windows

## Acceptance criteria

- [ ] `/cd pcb` with Tab produces `pcb/`
- [ ] Nested directory completion works repeatedly
- [ ] Both Enter and Tab work
- [ ] Forward slash and Windows backslash input work
- [ ] Absolute and relative paths work
- [ ] Directory names with spaces work
- [ ] Windows drive roots and UNC paths work
- [ ] Remote Windows directory navigation from macOS works
- [ ] No regression on macOS or Linux

## Constraints

- Do NOT implement a workaround requiring manual path correction
- Do NOT change Strata, Cloudflare, model configs, or network settings
- Provide: source diff, regression test results, build commands, install commands, rollback procedure
- Do NOT declare success until actual interactive directory navigation test passes
