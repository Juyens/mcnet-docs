---
title: What mcnet is
description: Manage Minecraft server files, jars and secrets in a Git repository.
---

With mcnet, you can keep the settings for several Minecraft servers in one Git repository. You choose which files to track. Worlds, logs and plugin data can stay on the machine that runs each server.

## What goes in Git?

- **Configuration files** follow [rules](/mcnet-docs/concepts/rules/) you write for each server and plugin.
- **Jar versions** go in [server.json](/mcnet-docs/reference/server-json/). Each entry records the file's SHA-256 hash so you can get the same jar on another machine from a URL or an [S3-compatible bucket](/mcnet-docs/concepts/bucket/).
- **Secrets** appear as placeholders like `${VARIABLE}`. When you [run a server locally](/mcnet-docs/concepts/secrets/), mcnet fills in the values and restores the placeholders when the server stops.

## How do I get started?

[Install mcnet](/mcnet-docs/start/install/), then [import a Paper server](/mcnet-docs/start/first-steps/) or [create a server](/mcnet-docs/guides/create-server/). Run `mcnet validate` to check your files before you commit.

For production, run [deploy](/mcnet-docs/guides/deploy-vps/) on the machine that will host the servers. It prepares a local folder for each server you select. You still need to install Java, manage background processes and restarts, and back up your worlds.
