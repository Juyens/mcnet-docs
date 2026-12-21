---
title: Deploy
description: Prepare a local folder for each production server.
---

```sh
mcnet deploy . --server survival --to /srv/minecraft
```

This builds `survival` in `/srv/minecraft/survival/`. Each server gets its own `<to>/<server>/` folder.

## Choose a source

- Pass a network folder to use the files as they are. If you have uncommitted changes, mcnet includes them and warns you with `uncommitted`.
- Pass a Git URL to clone the latest commit into a temporary folder. Use `--ref <ref>` with a URL to select a branch or tag. Git won't prompt, so configure a deploy key or credential helper. mcnet rejects URLs containing credentials.

## Check what gets deployed

mcnet copies files selected by `git` rules and adds the pinned jars and the files listed in `bucket.json`. It leaves out `manifests/` and `server.json`.

The deployed files contain real secret values. Supply only the variables for the servers you select, using the network's `.env` or `--env`. Environment variables take precedence.

## Update an existing server

Use `--dry-run` to run checks and retrieve jars and bucket files without writing to the target. mcnet checks the deployment before writing and builds a new server folder separately before moving it into place.

By default, the target must be empty or absent. Stop the server before using `--overwrite` on a populated folder. mcnet refuses to overwrite a server while a world holds `session.lock`.

With `--overwrite`, mcnet writes only changed files and deletes nothing. If `plugins/` contains another jar for a pinned plugin, mcnet moves it to `plugins/.old/`.
