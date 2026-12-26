---
title: Share a world
description: Build a world on your machine, upload it to the bucket as a zip and get it on other machines and in production.
---

Worlds belong to each server, so `deploy` never touches them. To share one you built on your machine, such as a hub, upload it to the [bucket](/mcnet-docs/guides/bucket/). Other machines get it with `mcnet fetch`, and you install it in production.

## Declare the world

Create `manifests/<server>/world.rules.json`. Only the worlds in this file can be uploaded or replaced.

```json
{
  "$schema": "../../schema/worlds.schema.json",
  "worldsVersion": 1,
  "worlds": [
    {
      "name": "hub",
      "world": ["dimensions/minecraft/hub"],
      "files": ["plugins/WorldGuard/worlds/hub/regions.yml"]
    }
  ]
}
```

| Field | Meaning |
|---|---|
| `name` | The name you use in the commands. |
| `world` | Folders or files inside the world folder. mcnet takes its name from `level-name` in `server.properties`. |
| `files` | Other folders or files that travel with the world, relative to `files/`. |
| `note` | Optional text for people. |

A world needs at least one path. The paths must go to `ignore` or have no rule, because `deploy` already installs the rest. If a path does not exist, the upload stops.

## Upload it

Stop your local server first, so that no file is half written.

```sh
mcnet upload world hub
```

mcnet stores the zip at `worlds/<sha256>.zip` and writes its hash to `servers/<server>/worlds.json`. Commit both files. An unchanged world is not uploaded again.

## Get it on another machine

After `git pull`, run `mcnet fetch`, or `mcnet run` to also start the server. A world the server does not have is installed. When there is a newer version of one it has, mcnet asks before replacing it and moves yours to `.world-backups/`, in the server's `files/`.

If you decline, it does not ask again until there is another version. To install it later, run `mcnet world install hub`.

:::note
Two versions of a world cannot be merged. Agree on who builds in it at a time.
:::

## Install it in production

Stop the production server and run this in an up-to-date copy of the network. `--to` is the folder you use with `mcnet deploy`.

```sh
mcnet world install hub --to /srv/minecraft
```

:::caution
Each declared path is replaced whole. What was built or changed there in production is no longer in the server.
:::

mcnet checks the zip before it changes anything. It moves the previous world to `.world-backups/<server>/` in the folder of `--to` and never deletes it, so remove old copies yourself. If the install fails, it puts the previous world back.

Add `--dry-run` to check the zip while the server runs.
