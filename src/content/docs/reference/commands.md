---
title: Commands
description: Look up command syntax, options and defaults.
---

## Global options

Use these options across commands. For a preview, add `--dry-run` before making changes.

| Option | Meaning |
|---|---|
| `--network <folder>` | Select a network. By default, mcnet searches the current folder and its parents. For `deploy`, pass the source directly. |
| `--env <file>` | Read this file instead of the network's `.env`. |
| `--dry-run` | Show the changes without making them. |
| `--json` | Print one [JSON report](/mcnet-docs/reference/json-report/) on stdout. |
| `-q`, `--quiet` | Show only errors. |
| `-v`, `--verbose` | Include `info` items and full lists. Omit `--quiet`. |
| `--color <auto\|always\|never>` | When to color the output. `auto` by default. |
| `--version` | Show the version. |
| `-h`, `--help` | Show help, for mcnet or a command. |

For deletions, confirm the prompt in your terminal. In scripts without a terminal or with `--json`, pass `--yes` to confirm.

## init

```
mcnet init [folder]
```

Create a network in the current folder or the folder you specify. Running this again refreshes the schemas and keeps your existing `.gitignore`, `.gitattributes` and `.env.example`.

## server list

```
mcnet server list
```

List the servers with their Minecraft version, loader and number of plugins.

```console
$ mcnet server list
NAME      MINECRAFT  LOADER    PLUGINS
lobby     26.3       paper     4
proxy     proxy      velocity  3
survival  26.3       not set   37
```

## server add

```
mcnet server add <name> (--minecraft <version> | --proxy) --runtime <file | papermc:<project>[@<version>]>... [--loader <loader>] [--from <server>]
```

| Option | Meaning |
|---|---|
| `--runtime <file>` | Supply at least one startup file, or `papermc:<project>` to download the newest stable build from PaperMC. Repeat for additional files. mcnet copies each into `files/` and pins it. Add plugins separately. |
| `--minecraft <version>` | The Minecraft version. Required unless you use `--proxy` or `--from`. |
| `--proxy` | Create a proxy, such as Velocity, which has no Minecraft version. |
| `--loader <loader>` | The software that loads the plugins, such as `paper` or `velocity`. `plugin add` uses it for Modrinth. With `papermc:`, it is the project unless you give one. |
| `--from <server>` | Copy that server's plugins, manifests and `git` files. Its Minecraft version and loader are used unless you give others. |

## server import

```
mcnet server import <folder> (--minecraft <version> | --proxy) --runtime <file>... [--name <name>] [--loader <loader>]
```

[Import a server](/mcnet-docs/guides/import/) to copy its folder, pin startup files and plugins, and create empty manifests. The folder name becomes the server name unless you specify `--name`.

## server update

```
mcnet server update <name> [--runtime <file | papermc:<project>[@<version>]>] [--minecraft <version>] [--loader <loader>] [--replace <file>]
```

Change the server jar, the Minecraft version or the loader. Stop the server first.

```sh
mcnet server update survival --minecraft 26.3 --runtime papermc:paper
mcnet server update survival --loader paper
```

`--runtime` replaces the jar and deletes the old one. Worlds, plugins and settings stay as they are, so check that your plugins support the new version. mcnet warns with `runtime-renamed` about start scripts that still name the old jar. If the server has several startup files, use `--replace` to say which one.

## server remove

```
mcnet server remove <name> [--yes]
```

Stop the server first. Once you confirm, mcnet deletes `servers/<name>/` and `manifests/<name>/`, including world data.

## plugin list

```
mcnet plugin list [--server <name>]
```

List the pinned plugins of every server, or of one with `--server`. The source is the site of the plugin's `url`. A plugin with `no url` comes from the bucket, or exists only on your machine; `mcnet validate --sources` tells you which.

```console
$ mcnet plugin list --server survival
NAME       VERSION  SOURCE
LuckPerms  5.5.95   cdn.modrinth.com
Vegas      3.1.0    no url
```

## plugin add, plugin update

```
mcnet plugin add <jar | modrinth:<project>[@<version>]> --server <name> [options]
mcnet plugin update <jar | modrinth:<project>[@<version>]> --server <name> [options]
```

| Option | Meaning |
|---|---|
| `--server <name>` | Required. |
| `--name <name>` | The plugin name, for a jar without a descriptor. |
| `--version <version>` | Supply the version if the jar doesn't specify one. |
| `--loader <loader>` | The Modrinth loader, such as `paper` or `velocity`. Required with `modrinth:` if `server.json` has no `loader`. Not allowed with a file. |

Use `add` to pin a plugin. It creates a manifest only if one doesn't exist. Use `update` to replace the jar and keep the manifest.

## plugin remove

```
mcnet plugin remove <name> --server <name> [--yes]
```

Enter the plugin name in any case. Once you confirm, mcnet removes the pin, jar, manifest and files controlled by its rules, including data.

## rules sync

```
mcnet rules sync [--server <name>]
```

Rebuild the `.gitignore` of every server, or of one with `--server`.

## rules explain

```
mcnet rules explain <path> --server <name>
```

Find the matching rule and manifest. Give a path relative to `files/` or include the `servers/<name>/files/` prefix.

## run

```
mcnet run [--server <name>] [--allow-missing] [--force] [-- <command>...]
```

| Option | Meaning |
|---|---|
| `--server <name>` | The server. Only needed when the network has several. |
| `--allow-missing` | Start with the files that are here, without fetching any. |
| `--force` | Start even if a world's `session.lock` is held. |

Bring the server up to date as `mcnet fetch` does, and start it in `files/` with [secrets filled in](/mcnet-docs/concepts/secrets/). Without a command, it runs the script of `start` in [`server.json`](/mcnet-docs/reference/server-json/). If that is not set either, it looks for `run.bat` or `start.bat` on Windows, and `run.sh` or `start.sh` on Linux.

If you changed a pinned jar on this machine, `run` stops instead of replacing it.

## upload

```
mcnet upload [--server <name>] [--force | --skip]
mcnet upload plugins [--all] [--server <name>] [--force | --skip]
mcnet upload world <name> [--server <name>] [--force]
```

- `upload` sends the pinned jars without a `url` and the files of `bucket` rules.
- `upload plugins` sends only the jars.
- `upload world` sends a world of `world.rules.json` as a zip. The server must be stopped. See [Share a world](/mcnet-docs/guides/worlds/).

| Option | Meaning |
|---|---|
| `--force` | Upload files even if the bucket already has them, and share your copy of files that also changed in the network. |
| `--skip` | Warn about files that can't be uploaded, such as missing or changed jars, and upload the rest. By default, any of them stops the upload. |
| `--all` | Also send the jars with a `url`, which can be downloaded from somewhere else. |

## fetch

```
mcnet fetch [--server <name>] [--force] [--yes]
```

Restore jars that are missing or changed and [bucket files](/mcnet-docs/concepts/bucket/#files-kept-in-the-bucket) that are missing or out of date. They come from a local copy, the bucket or the jar's `url`. Use `--force` to write while the server runs.

It also:

- Installs the [uploaded worlds](/mcnet-docs/guides/worlds/) the server does not have, and asks before replacing one that has a newer version. With `--yes` it does not ask. The server must be stopped.
- Moves to `plugins/.old/` the plugins it installed that the network no longer has. Jars you added by hand stay.

## bucket list

```
mcnet bucket list [folder] [--server <name>]
```

Show what the bucket holds, with the names your network gives it. Each jar has its own line, and the files of a `bucket` rule share one. Pass a folder, relative to `files/`, to see what is inside it. Add `--verbose` to list every file.

## bucket status

```
mcnet bucket status
```

Show the bucket's name and endpoint, whether mcnet can read, write and delete there, how much it holds, and how many files no server uses or are missing. It stores and deletes a small test object, unless you add `--dry-run`. A key that can only read shows `Write  no`.

```console
$ mcnet bucket status
Bucket    my-network-jars
Endpoint  https://<account-id>.r2.cloudflarestorage.com
Read      ok
Write     ok
Delete    ok
Holds     1536 files, 90.9 MB
Unused    none
Missing   none
```

## bucket prune

```
mcnet bucket prune [--min-age <days>] [--yes]
```

Confirm to delete jars that no server pins, files that no `bucket.json` lists and worlds that no `worlds.json` lists. By default, mcnet keeps uploads less than one day old.

## world install

```
mcnet world install <name> [--to <folder>] [--server <name>]
```

| Option | Meaning |
|---|---|
| `--to <folder>` | The folder that has one folder per server, as in `deploy`. Without it, the world goes to the server of this network. |
| `--server <name>` | The server. Only needed when several declare the world. |

Replace a [declared world](/mcnet-docs/guides/worlds/) of a server with the uploaded one. The server must be stopped. The previous world is moved to `.world-backups/` in the folder of `--to` or in the server's `files/`.

## deploy

```
mcnet deploy <folder | git-url> --server <name>... --to <folder> [--ref <ref>] [--overwrite]
```

| Option | Meaning |
|---|---|
| `--server <name>` | Required, repeatable. |
| `--to <folder>` | Required. Each server goes to `<folder>/<server>/`. |
| `--ref <ref>` | A branch or tag, only for a Git URL. |
| `--overwrite` | Write over a folder that is not empty. |

See [deploy](/mcnet-docs/concepts/deploy/).

## validate

```
mcnet validate [--server <name>] [--rules] [--sources] [--jars] [--git]
```

Check the network without changing files. By default you get a summary with the command that shows each problem.

```console
$ mcnet validate
Rules    2 warnings  mcnet validate --rules
Sources  ok
Jars     1 error     mcnet validate --jars
Git      ok
```

Each option answers one question in detail. You can combine them, or use `--verbose` to see everything.

| Option | Question |
|---|---|
| `--rules` | Does every file have a rule? Warns about files without one and empty plugin manifests. |
| `--sources` | Can other machines get every jar? Checks that each `url` works, without downloading the jar, and that jars without one are in the bucket. |
| `--jars` | Are the jars in `plugins/` the ones in `server.json`? Finds jars that are not pinned, changed or duplicated. |
| `--git` | Is it safe to commit? Finds secrets, an outdated `.gitignore` and bucket files you forgot to upload. |

Use `--server` to check one server and skip network-wide checks such as the root `.gitignore`.

## upgrade

```
mcnet upgrade
```

Replace mcnet with the latest release from GitHub, after checking its SHA-256. You can run it from any folder. Add `--dry-run` to see whether there is a newer version without installing it.

## version

```
mcnet version
```

Check which version, operating system and architecture you're running.
