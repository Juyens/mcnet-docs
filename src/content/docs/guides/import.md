---
title: Import an existing server
description: Bring a server folder that already runs into a network.
---

Stop the server first, so the copy is consistent.

## Import

From inside the network:

```sh
mcnet server import ../old-survival --runtime paper.jar --name survival --minecraft 26.3
```

- `--runtime` names each file the server needs to start that is not a plugin. Repeat it for more than one. A relative path is looked up in the imported folder first, and the file must be inside that folder.
- `--name` is the server name. Without it, the folder name is used.
- `--minecraft` is the Minecraft version. Leave it out for a proxy.

Add `--dry-run` to see what would happen.

The import:

- copies every file, worlds and logs included, into `servers/<name>/files/`, except `.gitignore` and mcnet's temporary files;
- pins the runtime files and every jar directly in `plugins/`, taking each plugin's name and version from its `plugin.yml`, `paper-plugin.yml` or `velocity-plugin.json`;
- creates an empty manifest for the server and for each plugin.

It does not change the original folder. It refuses a folder with links, a folder that overlaps the network, and a plugin jar it cannot identify.

## Then

1. Run `mcnet validate`. It lists the files without a rule.
2. Write [rules](/mcnet-docs/concepts/rules/) in the manifests, one per folder or file, and run `mcnet rules sync`.
3. Run `mcnet validate` again. Declare each `secret-plaintext` it finds as a [secret](/mcnet-docs/concepts/secrets/).
4. Check what Git would commit with `git status`, then commit.
5. Make the jars available to other machines: [upload them to a bucket](/mcnet-docs/guides/bucket/), or give each pin a `url`.

## Another server like this one

`server add` with `--from` creates a new server with the other one's plugins, manifests and `git` files:

```sh
mcnet server add creative --runtime paper.jar --from survival
```
