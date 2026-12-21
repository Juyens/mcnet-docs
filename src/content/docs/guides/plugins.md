---
title: Add plugins
description: Install a plugin from a local jar or Modrinth, update it or remove its files.
---

Stop the server first. mcnet won't change plugins on a running server. Choose one of the following ways to add a jar to `files/plugins/` and create its manifest.

## Install a local jar

```sh
mcnet plugin add ~/Downloads/LuckPerms-Bukkit-5.5.95.jar --server survival
```

mcnet reads the name and version from `plugin.yml`, `paper-plugin.yml` or `velocity-plugin.json`. If the jar has no descriptor, supply `--name` and `--version`.

mcnet also looks up the hash on Modrinth. If it finds the jar, it saves the download `url` with the pin.

## Install from Modrinth

```sh
mcnet plugin add modrinth:luckperms --server survival --loader paper
mcnet plugin add modrinth:luckperms@5.5.95 --server survival --loader paper
```

Choose the first command for the newest release compatible with your loader and Minecraft version. Use the second to select a specific Modrinth version ID or number. You can leave out `--loader` if the server's `server.json` has a `loader`.

## Track the plugin settings

A new manifest starts empty. Start the server once and run `mcnet validate --rules` to find the files the plugin created. Add rules to `manifests/survival/plugins/<Name>.json`, then run `mcnet rules sync`.

## Update a plugin

```sh
mcnet plugin update modrinth:luckperms --server survival --loader paper
```

mcnet updates the jar, version, hash and `url` while keeping your manifest. The plugin name must stay the same. To change it, remove the plugin and add it again.

## Remove a plugin

:::caution
Removal deletes the jar, the manifest and every file whose first matching rule belongs to that manifest, including plugin data. Preview the list with `--dry-run` first.
:::

```sh
mcnet plugin remove LuckPerms --server survival
```

mcnet asks for confirmation unless you pass `--yes`. It warns you about files left in `plugins/<Name>/` because the manifest didn't control them.
