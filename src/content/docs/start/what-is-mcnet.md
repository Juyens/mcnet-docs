---
title: What mcnet is
description: What mcnet does and what it does not do.
---

mcnet keeps the description of a Minecraft server network in a Git repository:

- which files make up each server, with every jar pinned by its SHA-256;
- which files are versioned in Git and which belong to the running server, such as worlds, logs and plugin data;
- which values are secrets, so that Git holds `${VARIABLE}` instead of the value.

With that description mcnet can:

- run a server locally, writing the real values while it runs and putting the placeholders back afterwards;
- check the repository and report what is wrong with it;
- keep the jars in an S3-compatible bucket, so another machine can get them;
- build the servers you choose into a folder, ready to start in production.

## What it does not do

mcnet does not download Java, start servers in the background, watch processes or restart them. It does not copy files to other machines: `deploy` writes to a folder of the machine it runs on. It does not back up worlds.
