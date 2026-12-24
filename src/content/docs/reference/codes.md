---
title: Message codes
description: The stable codes of report items.
---

Look for the code in brackets after the message level, as in `warning[no-rule]`. In a [JSON report](/mcnet-docs/reference/json-report/), use the `code` field. Codes stay stable after release.

## Problems

| Code | Level | Meaning |
|---|---|---|
| `failed` | error | The command stopped because of an error. Text output shows it as `error:` without the code. |
| `no-rule` | warning, info | No rule matches this file. |
| `gitignore-stale` | error, warning | A `.gitignore` that does not match the rules. An error in `validate`. |
| `secret-plaintext` | error | A value that looks like a secret in a file tracked by Git, or a declared secret that holds a value. |
| `secret-missing` | error | A declared secret whose file or key is not there. |
| `jar-hash-mismatch` | error, warning | A file that differs from its pin. |
| `jar-missing` | error, warning, info | A pinned file that is not there or cannot be obtained. |
| `jar-young` | info | Unused files `bucket prune` kept because they were uploaded recently. |
| `not-uploaded` | warning | Files of a `bucket` rule that changed here and are not uploaded, or a world of `world.rules.json` that was never uploaded. |
| `file-missing` | error, info | A file listed in `bucket.json` that is not on this machine or cannot be obtained. |
| `file-outdated` | error, warning | A bucket file older than the one in the network. |
| `file-conflict` | error, warning | A bucket file that changed both here and in the network. |
| `file-not-in-bucket` | error | A file listed in `bucket.json` or a world listed in `worlds.json` that the bucket does not have, with `bucket status`. |
| `bucket-unused` | warning | Files in the bucket that no server uses, with `bucket status`. |
| `source-failed` | error, warning | A source failed or returned a file with the wrong hash. |
| `rule-unused` | warning, info | A rule that matches no file. |
| `rule-shadowed` | warning, info | An earlier rule takes precedence or duplicates this one. |
| `invalid-file` | error | A file that cannot be read or does not follow its format. |
| `manifest-missing` | error | A manifest the server needs does not exist. |
| `manifest-unused` | warning, info | No server or plugin uses this manifest, or `plugin add` kept an existing one. |
| `jar-no-url` | warning, info | The file lacks both a `url` and a bucket copy, or the URL lookup failed. |
| `url-failed` | warning, info | The `url` of a jar does not work. Only info when the bucket has the jar. |
| `manifest-empty` | warning | The manifest of a plugin with a folder has no rules. |
| `runtime-renamed` | warning | A file, such as a start script, still names the server jar that `server update` replaced. |
| `schema-stale` | warning | A file in `schema/` is not the one of your mcnet version. Run `mcnet init` to refresh it. |
| `jar-unpinned` | error | A jar in `plugins/` that no pin names. |
| `jar-duplicate` | error | Two jars in `plugins/` for the same plugin. |
| `jar-pin-mismatch` | error | A pinned jar whose descriptor names another plugin or version. |
| `jar-invalid` | error | A jar that cannot be read. |
| `env-example-missing` | warning | A declared variable missing from `.env.example`. |
| `root-gitignore` | error | A root `.gitignore` that lets `.env` or jars into Git. |
| `link` | warning | A link inside a server's files, which mcnet does not follow. |
| `uncommitted` | warning | Your local deployment includes uncommitted changes. |

## Changes

Use these codes to see what changed or what `--dry-run` would change. Look for the `change` level or, for extra detail with `--verbose`, `info`.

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
| `install` | Installed |
