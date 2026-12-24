---
title: First steps
description: Import a Paper server, choose what goes in Git and run it locally.
---

Stop your Paper server so its files stay consistent during the import. If you don't have one yet, [create a server](/mcnet-docs/guides/create-server/).

This example uses an `old-survival` folder with `paper.jar`, `server.properties`, `eula.txt`, `config/`, LuckPerms and its data in `plugins/`, a world and logs. Your file counts and sizes will vary.

## Create a network

Start in the folder that contains `old-survival`. Create the network, then initialize Git inside it.

```console
$ mcnet init my-network
     Created servers/.gitkeep
     Created manifests/.gitkeep
     Created schema/server.schema.json
     Created schema/manifest.schema.json
     Created schema/worlds.schema.json
     Created .gitignore
     Created .gitattributes
     Created .env.example
    Finished 8 changes
$ cd my-network
$ git init
```

## Import your server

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

mcnet copies the server and leaves the original folder intact. Use `--runtime` for each startup file other than plugins. mcnet looks for relative paths in the source folder first.

## Choose what to track

With empty rules, Git ignores the imported files. Check which files still need a rule.

```console
$ mcnet validate --rules
warning[no-rule]: no rule covers this file
  --> servers/survival/files/server.properties
   = help: add a rule to manifests/survival/server.rules.json
...
Rules    6 warnings
```

In `manifests/survival/server.rules.json`, track the settings and EULA file. Keep the world and logs local.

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

In `manifests/survival/plugins/LuckPerms.json`, put the rule for the configuration first so the broader rule only ignores the remaining files.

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

Regenerate the server's `.gitignore` to apply your rules.

```console
$ mcnet rules sync
     Updated servers/survival/files/.gitignore
    Finished 1 change
```

## Keep the RCON password out of Git

Run validation again. Now that you've selected `server.properties` for Git, mcnet checks it for secrets.

```console
$ mcnet validate --git
error[secret-plaintext]: possible secret in a file tracked by Git
  --> servers/survival/files/server.properties (key rcon.password)
   = help: declare it in secrets and use ${VARIABLE} instead of the value
...
```

Replace the password in `server.properties` with a placeholder.

```properties
rcon.password=${SURVIVAL_RCON_PASSWORD}
```

Add this entry alongside `rules` in `server.rules.json`.

```json
"secrets": [
  { "file": "server.properties", "key": "rcon.password", "env": "SURVIVAL_RCON_PASSWORD" }
]
```

Save your password in the ignored `.env` file. Leave the value blank in `.env.example` so others know which variable to set.

```sh
# .env
SURVIVAL_RCON_PASSWORD=the-real-password

# .env.example
SURVIVAL_RCON_PASSWORD=
```

## Commit and start the server

Fix any validation errors before you commit.

```console
$ mcnet validate
$ git add .
$ git commit -m "Add the survival server"
$ mcnet run --server survival -- java -jar paper.jar nogui
```

mcnet fills in the password in `server.properties` while the server runs and restores the placeholder when it stops.

Git skips jars. If `mcnet validate --sources` warns that a jar has no `url`, add a `url` to its entry or [set up a bucket](/mcnet-docs/guides/bucket/) so other machines can fetch it.
