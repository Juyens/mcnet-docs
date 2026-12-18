---
title: Secrets and run
description: Use placeholders for passwords and supply their values when the server starts.
---

Replace each secret in a tracked file with `${VARIABLE}`. Keep the value in your environment or in `.env`.

## Declare a secret

Add a `secrets` entry to the manifest that covers the file.

```json
"secrets": [
  { "file": "server.properties", "key": "rcon.password", "env": "SURVIVAL_RCON_PASSWORD" }
]
```

- Set `file` to the path of a YAML, JSON or `.properties` file under `files/`.
- Set `key` to the setting you want to replace. Use dots for nested keys such as `proxies.velocity.secret`.
- Choose an uppercase variable name for `env`. mcnet reserves names starting with `MCNET_`.

mcnet changes only the value. It preserves comments, key order, other settings and line endings.

## Supply the values

Git ignores `.env` at the network root. Use `--env <file>` to read another file. Write one `KEY=value` per line. You can quote values with single or double quotes and prefix keys with `export `. mcnet skips blank lines and lines starting with `#`.

Environment variables take precedence. mcnet keeps secret values out of its reports and error messages.

## Run the server

```sh
mcnet run --server survival -- java -jar paper.jar nogui
```

1. mcnet checks whether a world holds `session.lock`. If so, it stops unless you use `--force`.
2. It checks each pinned file against its hash. Use `--allow-missing` to treat missing or changed files as warnings.
3. It checks that all declared secrets have values before filling them in.
4. It runs your command in the server's `files/` folder. Relative paths like `./start.sh` start there. For a bare command name, mcnet searches `PATH`. The process inherits your environment and gets additional variables from `.env`, except those starting with `MCNET_`.
5. When the process exits, even after a failure, mcnet restores the placeholders and normally returns the [server's exit code](/mcnet-docs/reference/exit-codes/).

:::caution
If mcnet itself stops unexpectedly, real values may remain on disk. The next `run` restores placeholders first. Check with `mcnet validate` before committing.
:::

## Find exposed secrets

`validate` reports `secret-plaintext` for declared settings that still contain values. It also scans files selected for Git for likely passwords and tokens, and for copies of declared secret values.
