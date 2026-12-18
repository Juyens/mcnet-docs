---
title: Message codes
description: The stable codes of report items.
---

Every item of a report has a code. A code never changes once released. In text output it follows the level, as in `warning[no-rule]`.

## Problems

| Code | Level | Meaning |
|---|---|---|
| `failed` | error | The command stopped because of an error. Text output shows it as `error:` without the code. |
| `no-rule` | warning, info | A file that no rule covers. |
| `gitignore-stale` | error, warning | A `.gitignore` that does not match the rules. An error in `validate`. |
| `secret-plaintext` | error | A value that looks like a secret in a file tracked by Git, or a declared secret that holds a value. |
| `secret-missing` | error | A declared secret whose file or key is not there. |
| `jar-hash-mismatch` | error, warning | A file that differs from its pin. |
| `jar-missing` | error, warning, info | A pinned file that is not there or cannot be obtained. |
| `jar-not-in-bucket` | error | A pinned jar the bucket does not have, with `validate --bucket`. |
| `jar-young` | info | Unused jars `prune` kept because they were uploaded recently. |
| `source-failed` | error, warning | A source of jars failed or gave the wrong bytes. |
| `rule-unused` | warning, info | A rule that matches no file. |
| `rule-shadowed` | warning, info | A rule that never decides, or repeats an earlier one. |
| `invalid-file` | error | A file that cannot be read or does not follow its format. |
| `manifest-missing` | error | A manifest the server needs does not exist. |
| `manifest-unused` | warning, info | A manifest that belongs to no server or plugin, or one `plugin add` kept. |
| `jar-no-url` | warning, info | A pinned file without a `url` and not in the bucket, or a `url` that could not be looked up. |
| `jar-unpinned` | warning | A jar in `plugins/` that no pin names. |
| `jar-duplicate` | error | Two jars in `plugins/` for the same plugin. |
| `jar-pin-mismatch` | error | A pinned jar whose descriptor names another plugin or version. |
| `jar-invalid` | error | A jar that cannot be read. |
| `env-example-missing` | warning | A declared variable missing from `.env.example`. |
| `root-gitignore` | error | A root `.gitignore` that lets `.env` or jars into Git. |
| `link` | warning | A link inside a server's files, which mcnet does not follow. |
| `uncommitted` | warning | `deploy` from a folder with changes not committed. |

## Changes

These describe what a command did, or would do with `--dry-run`. Their level is `change`, or `info` for detail shown with `--verbose`.

| Code | Text output |
|---|---|
| `copy` | Copied |
| `create` | Created |
| `delete` | Deleted |
| `move` | Moved |
| `pin` | Pinned |
| `unpin` | Unpinned |
| `run` | Running |
| `upload` | Uploaded |
| `fetch` | Fetched |
| `update` | Updated |
| `write` | Wrote |
| `deploy` | Deployed |
