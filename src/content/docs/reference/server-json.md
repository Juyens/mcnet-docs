---
title: server.json
description: The format of servers/<server>/server.json.
---

Open `servers/<server>/server.json` to check which files mcnet expects. Each SHA-256 hash identifies the exact file to fetch. The URL and hashes below are examples.

```json
{
  "$schema": "../../schema/server.schema.json",
  "serverVersion": 1,
  "name": "survival",
  "minecraft": "26.3",
  "loader": "paper",
  "start": { "windows": "run.bat", "linux": "run.sh" },
  "runtime": [
    {
      "path": "paper.jar",
      "version": "26.3",
      "sha256": "cf57fea13cc0ef2999a1a7e9a4680699f31a53532e5d4247b82f99035f6534f0",
      "url": "https://example.com/paper.jar"
    }
  ],
  "plugins": [
    {
      "name": "LuckPerms",
      "path": "plugins/LuckPerms-Bukkit-5.5.95.jar",
      "version": "5.5.95",
      "sha256": "6f53a51422c9097bb7697e882c4e57dcf62687c2a816d5132214abe972a6aad4"
    }
  ]
}
```

| Field | Required | Meaning |
|---|---|---|
| `$schema` | no | The schema, for editors. |
| `serverVersion` | yes | The format version, `1`. |
| `name` | yes | The server name. It must match the folder. |
| `minecraft` | no | The Minecraft version. A proxy has none. |
| `proxy` | no | `true` for a proxy, such as Velocity. |
| `loader` | no | The software that loads the plugins, with its Modrinth name, such as `paper` or `velocity`. |
| `start` | no | The script `mcnet run` starts the server with on `windows` and on `linux`, relative to `files/`. |
| `runtime` | yes | Pinned files the server needs that are not plugins. Can be empty. |
| `plugins` | yes | Pinned plugin jars. Can be empty. |

## Startup files (`runtime`)

| Field | Required | Meaning |
|---|---|---|
| `path` | yes | Path relative to `files/`, with `/`. |
| `version` | no | Free text. mcnet does not interpret it. |
| `sha256` | yes | SHA-256 of the file, 64 hex digits. |
| `url` | no | Public `http` or `https` download of the file. |

## Plugin jars (`plugins`)

| Field | Required | Meaning |
|---|---|---|
| `name` | yes | Plugin name, also the file name of its manifest. Letters, digits, `_`, `-` and dots. |
| `path` | yes | `plugins/<file>.jar`. |
| `version` | yes | Plugin version. |
| `sha256` | yes | SHA-256 of the jar. |
| `url` | no | Public download of the jar. |

Use only the fields listed here. mcnet ignores case when checking for duplicate plugin names and file paths. Each must be unique.
