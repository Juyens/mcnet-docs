---
title: Manifests
description: The format of server.rules.json and plugin manifests.
---

`manifests/<server>/server.rules.json` holds the rules and secrets of the server itself. `manifests/<server>/plugins/<name>.json` holds those of one plugin. Both have the same format.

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

## Rules

| Field | Required | Meaning |
|---|---|---|
| `path` | yes | A [pattern](/mcnet-docs/concepts/rules/#patterns) relative to `files/`. |
| `to` | yes | `git` or `ignore`. |
| `note` | no | Free text. `rules explain` shows it. |

## Secrets

| Field | Required | Meaning |
|---|---|---|
| `file` | yes | A `.yml`, `.yaml`, `.json` or `.properties` file relative to `files/`. |
| `key` | yes | The key in the file, with dots for nesting. |
| `env` | yes | Uppercase variable name, not starting with `MCNET_`. |

Unknown fields are errors. So is the same key of the same file declared twice.
