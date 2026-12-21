---
title: Manifests
description: The format of server.rules.json and plugin manifests.
---

Use `manifests/<server>/server.rules.json` for server settings and `manifests/<server>/plugins/<name>.json` for each plugin. Both use the same fields. This example tracks `server.properties`, ignores world data and declares the RCON password.

```json
{
  "$schema": "../../schema/manifest.schema.json",
  "manifestVersion": 1,
  "rules": [
    { "path": "server.properties", "to": "git" },
    { "path": "world/**", "to": "ignore", "note": "world data" }
  ],
  "secrets": [
    { "file": "server.properties", "key": "rcon.password", "env": "SURVIVAL_RCON_PASSWORD" }
  ]
}
```

| Field | Required | Meaning |
|---|---|---|
| `$schema` | no | The schema, for editors. A plugin manifest uses `../../../schema/manifest.schema.json`. |
| `manifestVersion` | yes | The format version, `1`. |
| `rules` | yes | [Rules](/mcnet-docs/concepts/rules/), in order. Can be empty. |
| `secrets` | no | [Secrets](/mcnet-docs/concepts/secrets/). |

## Choose files with rules

| Field | Required | Meaning |
|---|---|---|
| `path` | yes | A [pattern](/mcnet-docs/concepts/rules/#patterns) relative to `files/`. |
| `to` | yes | `git`, `ignore` or `bucket`. |
| `note` | no | Free text. `rules explain` shows it. |

## Declare secrets

| Field | Required | Meaning |
|---|---|---|
| `file` | yes | A `.yml`, `.yaml`, `.json` or `.properties` file relative to `files/`. |
| `key` | yes | The key in the file, with dots for nesting. |
| `env` | yes | Uppercase variable name, not starting with `MCNET_`. |

Use only the fields listed here. mcnet rejects duplicate declarations for the same file and key.
