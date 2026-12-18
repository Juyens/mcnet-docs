---
title: First steps
description: Turn a small existing server into a network and run it.
---

This page takes a small Paper server folder, `old-survival`, and puts it in a new network. The folder holds `paper.jar`, `server.properties`, `eula.txt`, `config/`, one plugin in `plugins/` and its data, a world and logs.

To create a server from nothing instead, see [create a server](/mcnet-docs/guides/create-server/).

Stop the server before you start.

## Create the network

```console
$ mcnet init my-network
     Created servers/.gitkeep
     Created manifests/.gitkeep
     Created schema/server.schema.json
     Created schema/manifest.schema.json
     Created .gitignore
     Created .gitattributes
     Created .env.example
    Finished 7 changes
$ cd my-network
$ git init
```

## Import the server

`--runtime` names the files the server needs to start that are not plugins. A relative path is looked up in the imported folder first.

```console
$ mcnet server import ../old-survival --runtime paper.jar --name survival --minecraft 26.3
      Copied 8 files (292 B) from /home/you/old-survival into servers/survival/files/
      Pinned paper.jar in servers/survival/server.json
      Pinned LuckPerms 5.5.95 in servers/survival/server.json
     Created servers/survival/server.json
     Created manifests/survival/server.rules.json (no rules yet)
     Created manifests/survival/plugins/LuckPerms.json (no rules yet)
     Created servers/survival/files/.gitignore
    Finished 7 changes
```

The original folder is not changed.

## Write the rules

There are no rules yet, so Git ignores every file. `validate` lists what has no rule:

```console
$ mcnet validate
warning[no-rule]: no rule covers this file
  --> servers/survival/files/server.properties
   = help: add a rule to manifests/survival/server.rules.json
...
validation passed with 7 warnings
```

Edit `manifests/survival/server.rules.json`:

```json
{
  "$schema": "../../schema/manifest.schema.json",
  "manifestVersion": 1,
  "rules": [
    { "path": "server.properties", "to": "git" },
    { "path": "eula.txt", "to": "git" },
    { "path": "config/**", "to": "git" },
    { "path": "world/**", "to": "ignore" },
    { "path": "logs/**", "to": "ignore" }
  ]
}
```

And `manifests/survival/plugins/LuckPerms.json`:

```json
{
  "$schema": "../../../schema/manifest.schema.json",
  "manifestVersion": 1,
  "rules": [
    { "path": "plugins/LuckPerms/config.yml", "to": "git" },
    { "path": "plugins/LuckPerms/**", "to": "ignore" }
  ]
}
```

Then regenerate the server's `.gitignore`:

```console
$ mcnet rules sync
     Updated servers/survival/files/.gitignore
    Finished 1 change
```

## Take the secrets out

`validate` now looks inside the files Git tracks and finds the password in `server.properties`:

```console
$ mcnet validate
error[secret-plaintext]: possible secret in a file tracked by Git
  --> servers/survival/files/server.properties (key rcon.password)
   = help: declare it in secrets and use ${VARIABLE} instead of the value
...
```

In `server.properties`, replace the value:

```properties
rcon.password=${SURVIVAL_RCON_PASSWORD}
```

Declare it in `server.rules.json`, next to `rules`:

```json
"secrets": [
  { "file": "server.properties", "key": "rcon.password", "env": "SURVIVAL_RCON_PASSWORD" }
]
```

Write the real value in `.env`, which Git ignores, and the name in `.env.example`:

```sh
# .env
SURVIVAL_RCON_PASSWORD=the-real-password

# .env.example
SURVIVAL_RCON_PASSWORD=
```

## Commit and run

```console
$ mcnet validate
$ git add .
$ git commit -m "Add the survival server"
$ mcnet run --server survival -- java -jar paper.jar nogui
```

While the server runs, `server.properties` holds the real password. When it stops, the placeholder is back.

The jars are not in Git. To get them on another machine, give each pin a `url` or [set up a bucket](/mcnet-docs/guides/bucket/). `validate` warns about pins that only this machine has.
