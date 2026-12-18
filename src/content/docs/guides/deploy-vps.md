---
title: Deploy to a VPS
description: Prepare and update production servers on a Linux VPS.
---

Run mcnet on the VPS because `deploy` writes to a local folder.

## Prepare the VPS

1. [Install mcnet](/mcnet-docs/start/install/), Git and Java.
2. Give each pinned jar a `url` or [upload it to a bucket](/mcnet-docs/guides/bucket/) so a fresh VPS can retrieve it.
3. Grant read access to the repository with a deploy key or credential helper.
4. Store production secrets and any `MCNET_BUCKET_*` settings in a separate environment file outside the deployed folders. Restrict access to the server account.

```sh
chmod 600 /home/mc/production.env
```

## Deploy your servers

```sh
mcnet --env /home/mc/production.env deploy git@github.com:you/my-network.git \
  --server survival --server proxy --to /home/mc/servers
```

This creates one folder per server under `/home/mc/servers/` with the secrets filled in. Add `--ref <tag>` to select a tag instead of the default branch.

Start each server as usual. For example, if your jar is named `paper.jar`, run the following commands.

```sh
cd /home/mc/servers/survival
java -jar paper.jar nogui
```

Use your service manager to start and supervise production servers. mcnet finishes once the files are ready.

## Update a server

Stop the server and preview the update with `--dry-run --verbose` to check each file. Then deploy with `--overwrite`.

```sh
mcnet --env /home/mc/production.env deploy git@github.com:you/my-network.git \
  --server survival --to /home/mc/servers --overwrite
```

This updates `survival`. Worlds, logs and plugin data excluded by your rules stay in place. Old jars for pinned plugins move to `plugins/.old/`. If you removed a file from Git, delete the deployed copy yourself.
