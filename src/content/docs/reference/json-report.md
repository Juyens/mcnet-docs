---
title: The --json report
description: The JSON every command prints with --json.
---

Use `--json` in scripts to read a single report from stdout. During `run`, the server's output goes to stderr. Usage errors such as missing arguments still appear as text.

```json
{
  "command": "validate",
  "ok": false,
  "dryRun": false,
  "items": [
    {
      "level": "error",
      "code": "gitignore-stale",
      "topic": "git",
      "server": "survival",
      "path": "servers/survival/files/.gitignore",
      "message": "the .gitignore does not match the rules",
      "help": "run mcnet rules sync --server survival"
    }
  ],
  "data": { "topics": ["rules", "sources", "jars", "git"], "servers": ["survival"], "noRule": { "survival": {} } }
}
```

| Field | Meaning |
|---|---|
| `command` | The command, such as `validate` or `plugin add`. |
| `ok` | `true` when no item is an error. |
| `dryRun` | `true` when changes were only planned. |
| `items` | What the command found and did. |
| `data` | The command's own result. |

## Read an item

| Field | Meaning |
|---|---|
| `level` | `error`, `warning`, `info` or `change`. |
| `code` | A [stable code](/mcnet-docs/reference/codes/). |
| `topic` | In `validate`, the question it answers: `rules`, `sources`, `jars` or `git`. Left out when the problem is about the whole network. |
| `server` | The server, when the item is about one. |
| `path` | The file or folder, with `/` separators. |
| `message` | What happened. |
| `help` | What to do about it. |

`server`, `path`, `message` and `help` are left out when they do not apply. All `info` items are included, without `--verbose`.

Match on `code` in your script because the message text can change.

## Look up command data

| Command | Fields |
|---|---|
| `init` | `root` |
| `server list` | `servers` (each with `name`, `minecraft`, `proxy`, `loader`, `plugins`; `null` when not set) |
| `server import` | `server`, `files`, `plugins` (count) |
| `server update` | `server`, `minecraft`, `loader`, `runtime` (the pinned startup files) |
| `plugin list` | `plugins` (each with `server`, `name`, `version`, `path`, `url`) |
| `plugin add`, `update`, `remove` | `server`, `plugin`, `version`, `path`, `sha256`, `url`, `previous` (`version`, `path`, `sha256`, or `null`) |
| `rules sync` | `servers` |
| `rules explain` | `server`, `path`, `destination`, `reason`; when a rule decides, also `rule`, `manifest`, `owner`, `position` |
| `run` | `server`, `command`, `exitCode` (`null` if the server did not run) |
| `bucket list` | `server`, `path`, `jars`, `files` and `worlds` (each with `path`, `servers`, `sha256`, `size`, `rule`), `unused` (each with `key`, `size`, or `null` when you ask for one server or folder) |
| `bucket status` | `bucket`, `endpoint`, `prefix`, `write` and `delete` (`true`, `false`, or `null` when not tried), `objects`, `bytes`, `unused` and `missing` (counts, or `null` if a server can't be read) |
| `upload` | `uploaded` (hashes), `present` (count) |
| `upload world`, `world install` | `server`, `world`, `sha256`, `files` (count), `bytes` (size of the zip); after an install that replaced a world, also `backup` |
| `bucket prune` | `deleted` (hashes), `bytes`, `young` (count) |
| `deploy` | `source`, `to`, `servers` (each with `server`, `target`, `files`, `jars`, `secrets`, `moved`) |
| `validate` | `topics` (the questions answered), `servers`, `noRule` (files without a rule, by server and then by folder) |
| `version` | `version`, `os`, `arch` |

Expect an empty object for commands outside this table or if the command stops before producing data. A completed check can still return data alongside errors.

`reason` in `rules explain` is `rule`, `no-rule`, `gitignore`, `jar`, `env` or `internal`.
