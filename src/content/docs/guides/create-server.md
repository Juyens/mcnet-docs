---
title: Create a server
description: Add a new server to a network, start it once and write its rules.
---

This guide creates a Paper server called `survival` from nothing. To bring in a server folder you already have, see [import an existing server](/mcnet-docs/guides/import/).

You need a network. If you do not have one yet:

```sh
mcnet init my-network
cd my-network
```

## Add the server

Download the server jar (here `paper-26.3-277.jar`) and pass it with `--runtime`. Use `--runtime` for every file the server needs to start that is not a plugin. Leave out `--minecraft` for a proxy.

```console
$ mcnet server add survival --runtime ../paper-26.3-277.jar --minecraft 26.3
      Copied servers/survival/files/paper-26.3-277.jar
     Created manifests/survival/server.rules.json (no rules yet)
      Pinned paper-26.3-277.jar in servers/survival/server.json
     Created servers/survival/server.json
     Created servers/survival/files/.gitignore
    Finished 5 changes
```

`servers/survival/files/` is the server folder: the server runs inside it. `server.json` pins the jar by its SHA-256:

```json
{
  "$schema": "../../schema/server.schema.json",
  "serverVersion": 1,
  "name": "survival",
  "minecraft": "26.3",
  "runtime": [
    {
      "path": "paper-26.3-277.jar",
      "sha256": "081ed9e93594efaed9a6c74f108d39902fa8a7245cd365fb157ddcf513af52c1"
    }
  ],
  "plugins": []
}
```

Jars never go to Git. If the jar has a public download link, add it as `"url"` to its runtime entry, so `mcnet fetch` and `mcnet deploy` can download it on another machine. Otherwise keep it in a [bucket](/mcnet-docs/guides/bucket/).

To start from another server instead, add `--from survival`: the new server gets its plugins, manifests and `git` files.

## Start it once

A new server folder is empty apart from the jar. Start the server once so it writes its files:

```sh
mcnet run --server survival -- java -jar paper-26.3-277.jar nogui
```

`run` starts the command inside `servers/survival/files/`. Paper stops on the first start until you accept the EULA: set `eula=true` in `eula.txt`, start it again and stop it once the world is generated.

To start it with a script, put `start.bat` or `start.sh` in `files/`, give it a `git` rule below, and pass it to `run`:

```sh
mcnet run --server survival -- sh start.sh
```

On Windows, use `-- cmd /c start.bat`.

## Write the rules

`validate` lists the files no rule covers, grouped by folder:

```console
$ mcnet validate
warning[no-rule]: 1 file has no rule
  --> servers/survival/files/config/
   = help: add rules to manifests/survival/server.rules.json, or run with --verbose to list the files

warning[no-rule]: no rule covers this file
  --> servers/survival/files/server.properties
   = help: add a rule to manifests/survival/server.rules.json
...
```

Give every file a destination in `manifests/survival/server.rules.json`. `git` files describe the server and are versioned; `ignore` files belong to the running server, such as worlds, logs and player lists. The first rule that matches a file wins.

```json
{
  "$schema": "../../schema/manifest.schema.json",
  "manifestVersion": 1,
  "rules": [
    { "path": "server.properties", "to": "git" },
    { "path": "eula.txt", "to": "git" },
    { "path": "start.bat", "to": "git" },
    { "path": "config/**", "to": "git" },
    { "path": "ops.json", "to": "ignore" },
    { "path": "logs/**", "to": "ignore" },
    { "path": "world/**", "to": "ignore" }
  ]
}
```

After editing rules by hand, regenerate the server's `.gitignore`:

```console
$ mcnet rules sync
     Updated servers/survival/files/.gitignore
    Finished 1 change
```

To see which rule decides a file:

```console
$ mcnet rules explain world/level.dat --server survival
world/level.dat: ignore
  rule world/** in manifests/survival/server.rules.json (rule 7)
```

See [rules](/mcnet-docs/concepts/rules/) for the patterns.

## Keep secrets out

If a `git` file holds a password, replace the value with a placeholder and declare it. In `server.properties`:

```properties
rcon.password=${SURVIVAL_RCON_PASSWORD}
```

In `manifests/survival/server.rules.json`, next to `rules`:

```json
"secrets": [
  { "file": "server.properties", "key": "rcon.password", "env": "SURVIVAL_RCON_PASSWORD" }
]
```

Put the real value in `.env` and the name alone in `.env.example`. `mcnet run` writes the value while the server runs and puts the placeholder back when it stops. See [secrets](/mcnet-docs/concepts/secrets/).

## Commit

```sh
mcnet validate
git add -A
git commit -m "Add the survival server"
```

Git takes `server.json`, the manifest, the `.gitignore` and the `git` files. The jar, the world and the logs stay out.

Next: [add plugins](/mcnet-docs/guides/plugins/).
