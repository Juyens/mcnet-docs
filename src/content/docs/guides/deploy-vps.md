---
title: Deploy to a VPS
description: Build the production servers on the machine that runs them.
---

`deploy` writes to a folder of the machine it runs on, so run mcnet on the VPS. The examples use a Linux VPS.

## Before the first deploy

1. [Install mcnet](/mcnet-docs/start/install/), Git and Java on the VPS.
2. Make sure every pinned jar has a `url` or is in the [bucket](/mcnet-docs/guides/bucket/): the VPS has no local copies.
3. Give the VPS read access to the repository with a deploy key or a credential helper.
4. Create the production `.env` on the VPS, outside the deployed folders, with the values of the declared secrets and the `MCNET_BUCKET_*` settings. Make it readable only by the user that runs the servers:

```sh
chmod 600 /home/mc/production.env
```

## Deploy

```sh
mcnet --env /home/mc/production.env deploy git@github.com:you/my-network.git \
  --server survival --server proxy --to /home/mc/servers
```

Add `--ref <tag>` to deploy a tag instead of the default branch.

Each server is now in `/home/mc/servers/<server>/`, with its secrets written. Start it as you normally would:

```sh
cd /home/mc/servers/survival
java -jar paper.jar nogui
```

mcnet does not start or supervise production servers. Use your service manager for that.

## Update

Stop the servers, then deploy again with `--overwrite`:

```sh
mcnet --env /home/mc/production.env deploy git@github.com:you/my-network.git \
  --server survival --to /home/mc/servers --overwrite
```

Worlds, logs and plugin data are not touched. A file you removed from the repository stays in the target: delete it by hand. Old versions of pinned plugins move to `plugins/.old/`.

Run with `--dry-run --verbose` first to see each file that would be written.
