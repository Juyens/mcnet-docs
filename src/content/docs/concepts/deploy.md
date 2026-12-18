---
title: Deploy
description: Building servers for production.
---

`deploy` builds the servers you ask for into a folder, ready to start:

```sh
mcnet deploy . --server survival --to /srv/minecraft
```

Each server goes to `<to>/<server>/`.

## The source

The first argument is a network folder or a Git URL.

- A folder is used as it is, uncommitted changes included, which `deploy` reports with an `uncommitted` warning.
- A URL is cloned, only the latest commit, to a temporary folder. `--ref <ref>` picks a branch or tag; it only applies to a URL. Git never prompts: access comes from a deploy key or a credential helper. A URL that holds credentials is refused.

## What ends up in the target

Only the files a `git` rule decides, and the pinned jars. Nothing from `manifests/` and not `server.json`. Declared secrets are written with their real values, taken from the network's `.env` or the file given with `--env`, overridden by the environment. Only the variables of the deployed servers are needed.

## Safety

Every check runs before anything is written. A new folder is built aside and moved into place when complete.

The target must be empty or not exist. With `--overwrite`, `deploy` writes over it:

- only files that differ are written, and nothing is deleted;
- another jar of a pinned plugin in `plugins/` is moved to `plugins/.old/`;
- a server that is running, with a world's `session.lock` held, is refused.

`--dry-run` gets the jars but writes nothing.
