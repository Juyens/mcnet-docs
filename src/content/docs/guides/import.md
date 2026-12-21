---
title: Import an existing server
description: Copy a working server into your network and choose what to commit.
---

Stop the server so its files won't change during the copy. Keep the source folder separate from the network and remove any links from the copy you plan to import. mcnet rejects links and overlapping folders.

## Copy the server

Run this inside your network. Add `--dry-run` to preview the import.

```sh
mcnet server import ../old-survival --runtime paper.jar --name survival --minecraft 26.3
```

- Repeat `--runtime` for each startup file other than plugins. Each file must be inside the source folder. mcnet checks there first for relative paths.
- Use `--name` to override the folder name.
- Set `--minecraft` to the Minecraft version. Omit it for a proxy.

mcnet leaves the original intact. It copies the files, including worlds and logs, to `servers/<name>/files/`, skipping `.gitignore` and its own temporary files.

It pins the startup files and every jar directly under `plugins/`. It reads each plugin's name and version from `plugin.yml`, `paper-plugin.yml` or `velocity-plugin.json`. If it can't identify a plugin, the import fails.

## Review the files before committing

The server and each plugin start with an empty manifest.

1. Run `mcnet validate --rules` to find files without rules.
2. Add [rules](/mcnet-docs/concepts/rules/) for files or folders in the manifests and run `mcnet rules sync`.
3. Run `mcnet validate --git`. For each `secret-plaintext` finding, [declare the secret](/mcnet-docs/concepts/secrets/) and replace its value with a placeholder.
4. Review `git status` and commit your changes.
5. [Upload jars to a bucket](/mcnet-docs/guides/bucket/) or add a `url` to each pin so other machines can fetch them.

## Reuse this configuration

```sh
mcnet server add creative --runtime paper.jar --from survival
```

With `--from`, `creative` gets the plugins, manifests and `git` files from `survival`. Supply the path to your own runtime jar.
