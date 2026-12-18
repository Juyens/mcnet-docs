---
title: Secrets and run
description: How secrets stay out of Git and reach the server only while it runs.
---

A secret is one value inside a file. In Git the file holds `${VARIABLE}`; the real value lives in `.env` or in the environment.

## Declaring a secret

A manifest lists its secrets:

```json
"secrets": [
  { "file": "server.properties", "key": "rcon.password", "env": "SURVIVAL_RCON_PASSWORD" }
]
```

- `file` is a YAML, JSON or `.properties` file under `files/`.
- `key` is the key inside it. Nested keys are written with dots, such as `proxies.velocity.secret`.
- `env` is an uppercase variable name. Names that start with `MCNET_` are reserved.

Only the bytes of that value change: comments, order, the other values and line endings stay as they were.

## The .env file

`.env` sits at the root of the network and is ignored by Git. `--env <file>` uses another one. It holds `KEY=value` lines; blank lines and lines starting with `#` are skipped, `export ` before a key is allowed and a value may be in single or double quotes. A variable set in the process environment wins over the same one in the file.

mcnet never prints a value, in its output or in error messages.

## What `run` does

```sh
mcnet run --server survival -- java -jar paper.jar nogui
```

1. Refuses if the server is already running, that is, if a world's `session.lock` is held. `--force` goes on anyway.
2. Checks that every pinned file is there and matches its pin. `--allow-missing` turns these errors into warnings.
3. Checks that every declared secret has a value, before writing anything.
4. Writes the values into the files.
5. Runs the command in the server's `files/` folder. A program with a folder in its path, such as `./start.sh`, is taken from there; a bare name is looked up in `PATH`. The variables of `.env` that do not start with `MCNET_` are added to its environment.
6. Puts the placeholders back when the process ends, however it ends.

If mcnet itself is killed, the next `run` starts by putting every placeholder back, and `validate` reports a declared secret that holds a value.

The exit code of `run` is the exit code of the server.

## Finding secrets in plain text

`validate` scans the files Git tracks for values under keys that name a secret, such as passwords and tokens, and for the values of declared secrets copied anywhere. It reports them as `secret-plaintext`.
