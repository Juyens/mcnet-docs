---
title: Add plugins
description: Pin, update and remove plugins from a jar file or Modrinth.
---

A plugin is a pinned jar in `files/plugins/` plus its manifest. Stop the server before changing its plugins: the plugin commands refuse a running server.

## From a jar file

```sh
mcnet plugin add ~/Downloads/LuckPerms-Bukkit-5.5.95.jar --server survival
```

The name and version come from the jar's `plugin.yml`, `paper-plugin.yml` or `velocity-plugin.json`. For a jar without one, pass `--name` and `--version`.

mcnet looks the jar up on Modrinth by its hash. If it is there, the pin gets its `url`.

## From Modrinth

```sh
mcnet plugin add modrinth:luckperms --server survival --loader paper
mcnet plugin add modrinth:luckperms@5.5.95 --server survival --loader paper
```

`--loader` is required. Without `@<version>`, mcnet takes the newest release for the loader and the server's Minecraft version. The version is a Modrinth version id or number.

## After adding

The new manifest has no rules. Start the server once, then run `mcnet validate` to see the files the plugin created, add rules to `manifests/survival/plugins/<Name>.json` and run `mcnet rules sync`.

## Update

```sh
mcnet plugin update modrinth:luckperms --server survival --loader paper
```

The jar, version, hash and `url` change; the manifest stays. The new jar must carry the same plugin name. To rename a plugin, remove it and add it again.

## Remove

```sh
mcnet plugin remove LuckPerms --server survival
```

This deletes the jar, the manifest and every file whose first matching rule is in that manifest, **plugin data included**. It asks first; `--yes` skips the question, and `--dry-run` lists what would go. Files left in `plugins/<Name>/` that no rule of the manifest decides stay, with a warning.
