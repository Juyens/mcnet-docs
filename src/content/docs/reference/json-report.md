---
title: The --json report
description: The JSON every command prints with --json.
---

With `--json`, a command prints one report on stdout and nothing else there. During `run`, the server's own output goes to stderr. Usage errors, such as a missing argument, are printed as text.

```json
{
  "command": "validate",
  "ok": false,
  "dryRun": false,
  "items": [
    {
      "level": "error",
      "code": "gitignore-stale",
      "server": "survival",
      "path": "servers/survival/files/.gitignore",
      "message": "the .gitignore does not match the rules",
      "help": "run mcnet rules sync --server survival"
    }
  ],
  "data": {}
}
```

| Field | Meaning |
|---|---|
| `command` | The command, such as `validate` or `plugin add`. |
| `ok` | `true` when no item is an error. |
| `dryRun` | `true` when changes were only planned. |
| `items` | What the command found and did. |
| `data` | The command's own result. |

## Items

| Field | Meaning |
|---|---|
| `level` | `error`, `warning`, `info` or `change`. |
| `code` | A [stable code](/mcnet-docs/reference/codes/). |
| `server` | The server, when the item is about one. |
| `path` | The file or folder, with `/` separators. |
| `message` | What happened. |
| `help` | What to do about it. |

`server`, `path`, `message` and `help` are left out when they do not apply. All `info` items are included, without `--verbose`.

Compare `code` values, not message text: messages can change.

## data

| Command | Fields |
|---|---|
| `init` | `root` |
| `server import` | `server`, `files`, `plugins` (count) |
| `plugin add`, `update`, `remove` | `server`, `plugin`, `version`, `path`, `sha256`, `url`, `previous` (`version`, `path`, `sha256`, or `null`) |
| `rules sync` | `servers` |
| `rules explain` | `server`, `path`, `destination`, `reason`; when a rule decides, also `rule`, `manifest`, `owner`, `position` |
| `run` | `server`, `command`, `exitCode` (`null` if the server did not run) |
| `check` | `bucket`, `jars` (objects in the bucket), `write` (`true`, or `null` when not asked) |
| `upload` | `uploaded` (hashes), `present` (count) |
| `prune` | `deleted` (hashes), `bytes`, `young` (count) |
| `deploy` | `source`, `to`, `servers` (each with `server`, `target`, `files`, `jars`, `secrets`, `moved`) |
| `validate` | `servers`, `noRule` (files without a rule, by server and then by folder) |
| `version` | `version`, `os`, `arch` |

Other commands, and a command that stopped with an error, have an empty object.

`reason` in `rules explain` is `rule`, `no-rule`, `gitignore`, `jar`, `env` or `internal`.
