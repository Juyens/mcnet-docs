---
title: Create a server
description: Set up a Paper server, track its settings and keep passwords out of Git.
---

This guide sets up a new Paper server called `survival`. If you already have a server folder, [import it](/mcnet-docs/guides/import/).

Start in your network folder. If you need a new network, create one first.

```sh
mcnet init my-network
cd my-network
```

## Add Paper

Create the server with its name, Minecraft version and startup file. With `papermc:paper`, mcnet downloads the newest stable build of Paper and records its `url`, so other machines can fetch it.

```console
$ mcnet server add survival --minecraft 26.3 --runtime papermc:paper
      Copied servers/survival/files/paper-26.3-277.jar from papermc:paper
     Created manifests/survival/server.rules.json (no rules yet)
      Pinned paper-26.3-277.jar in servers/survival/server.json
     Created servers/survival/server.json
     Created servers/survival/files/.gitignore
    Finished 5 changes
```

To use a jar you already have, pass its path instead, as in `--runtime ../server.jar --loader paper`. Repeat `--runtime` for each startup file other than plugins.

For a proxy, use `--proxy` instead of `--minecraft`.

```sh
mcnet server add proxy --proxy --runtime papermc:velocity
```

Your server runs in `servers/survival/files/`. Check `server.json` for the jar's SHA-256 hash. Yours depends on the file you downloaded.

```json
{
  "$schema": "../../schema/server.schema.json",
  "serverVersion": 1,
  "name": "survival",
  "minecraft": "26.3",
  "loader": "paper",
  "runtime": [
    {
      "path": "paper-26.3-277.jar",
      "version": "26.3-277",
      "sha256": "081ed9e93594efaed9a6c74f108d39902fa8a7245cd365fb157ddcf513af52c1",
      "url": "https://fill-data.papermc.io/v1/objects/081ed9e93594efaed9a6c74f108d39902fa8a7245cd365fb157ddcf513af52c1/paper-26.3-277.jar"
    }
  ],
  "plugins": []
}
```

Git skips jars. `papermc:` already records a `url`, so `mcnet fetch` and `mcnet deploy` can get the jar on another machine. For a jar of your own, add a public download link as `"url"` in its `runtime` entry or [upload it to a bucket](/mcnet-docs/guides/bucket/).

To reuse an existing server's plugins, manifests and `git` files, choose a new server name and add `--from survival`.

## Generate the server files

```sh
mcnet run --server survival -- java -jar paper-26.3-277.jar nogui
```

`run` starts Paper in `servers/survival/files/`. On the first start, Paper stops for the EULA. If you accept it, set `eula=true` in `eula.txt`. Start Paper again and stop it after the world generates.

If you use a startup script, put `start.sh` or `start.bat` in `files/` and add a `git` rule for it.

```sh
mcnet run --server survival -- sh start.sh
```

On Windows, use `-- cmd /c start.bat`.

## Choose which files to track

```console
$ mcnet validate --rules
warning[no-rule]: 1 file has no rule
  --> servers/survival/files/config/
   = help: add rules to manifests/survival/server.rules.json, or run with --verbose to list the files

warning[no-rule]: no rule covers this file
  --> servers/survival/files/server.properties
   = help: add a rule to manifests/survival/server.rules.json
...
```

`validate --rules` groups files without rules by folder. Edit `manifests/survival/server.rules.json` to cover your files. Use `git` for settings and `ignore` for worlds, logs and player lists. The first matching rule wins.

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

Regenerate the server's `.gitignore` after editing the rules.

```console
$ mcnet rules sync
     Updated servers/survival/files/.gitignore
    Finished 1 change
```

Check a path to see which rule applies.

```console
$ mcnet rules explain world/level.dat --server survival
world/level.dat: ignore
  rule world/** in manifests/survival/server.rules.json (rule 7)
```

Here, rule 7 keeps the world out of Git. See [patterns](/mcnet-docs/concepts/rules/#patterns) to adapt these rules.

## Protect passwords

Replace any password in a `git` file with a placeholder. For example, edit `server.properties`.

```properties
rcon.password=${SURVIVAL_RCON_PASSWORD}
```

Declare the variable alongside `rules` in `manifests/survival/server.rules.json`.

```json
"secrets": [
  { "file": "server.properties", "key": "rcon.password", "env": "SURVIVAL_RCON_PASSWORD" }
]
```

Put the value in `.env` and only the name in `.env.example`. [mcnet run](/mcnet-docs/concepts/secrets/) fills in the password at startup and restores the placeholder at shutdown.

## Commit your settings

If you just created the network, initialize Git in its root first. Fix validation errors before committing.

```sh
mcnet validate
git add -A
git commit -m "Add the survival server"
```

Git includes `server.json`, the manifest, `.gitignore` and the files you selected. The jar, world and logs stay local. You can now [add plugins](/mcnet-docs/guides/plugins/).
