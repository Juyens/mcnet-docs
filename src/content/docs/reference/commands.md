---
title: Commands
description: Every command and flag.
---

## Global options

These apply to every command.

| Option | Meaning |
|---|---|
| `--network <folder>` | The network. By default, the closest one above the current folder. Not for `deploy`. |
| `--env <file>` | The `.env` to read. By default, the network's. |
| `--dry-run` | Show the changes without making them. |
| `--json` | Print one [JSON report](/mcnet-docs/reference/json-report/) on stdout. |
| `-q`, `--quiet` | Show only errors. |
| `-v`, `--verbose` | Also show `info` items. Not with `--quiet`. |
| `--color <auto\|always\|never>` | When to color the output. `auto` by default. |
| `--version` | Show the version. |
| `-h`, `--help` | Show help, for mcnet or a command. |

Commands that delete ask for confirmation in a terminal. Without a terminal, or with `--json`, they fail unless you pass `--yes`.

## init

```
mcnet init [folder]
```

Creates the folders, schemas, `.gitignore`, `.gitattributes` and `.env.example` of a network, in the current folder by default. Safe to run again.

## server add

```
mcnet server add <name> --runtime <file>... [--minecraft <version>] [--from <server>]
```

| Option | Meaning |
|---|---|
| `--runtime <file>` | A file the server needs to start that is not a plugin. Required, repeatable. It is copied into `files/` and pinned. |
| `--minecraft <version>` | The Minecraft version. Leave it out for a proxy. |
| `--from <server>` | Copy that server's plugins, manifests and `git` files. Its Minecraft version is used unless you give one. |

## server import

```
mcnet server import <folder> --runtime <file>... [--name <name>] [--minecraft <version>]
```

Copies a server folder into the network, pins its runtime files and plugin jars and writes empty manifests. The name defaults to the folder's. See [import a server](/mcnet-docs/guides/import/).

## server remove

```
mcnet server remove <name> [--yes]
```

Deletes `servers/<name>/` and `manifests/<name>/`, after confirmation. Refuses a running server.

## plugin add, plugin update

```
mcnet plugin add <jar | modrinth:<project>[@<version>]> --server <name> [options]
mcnet plugin update <jar | modrinth:<project>[@<version>]> --server <name> [options]
```

| Option | Meaning |
|---|---|
| `--server <name>` | Required. |
| `--name <name>` | The plugin name, for a jar without a descriptor. |
| `--version <version>` | The version, for a jar without a descriptor. |
| `--loader <loader>` | The Modrinth loader, such as `paper` or `velocity`. Required with `modrinth:`, not allowed with a file. |

`add` pins a new plugin and creates its manifest, or keeps one already there. `update` replaces the jar of a pinned plugin and leaves the manifest.

## plugin remove

```
mcnet plugin remove <name> --server <name> [--yes]
```

Removes the pin, the jar, the manifest and the files its rules own, after confirmation. The name is compared without case.

## rules sync

```
mcnet rules sync [--server <name> | --all]
```

Regenerates each server's `.gitignore`. Without `--server` it takes every server, as `--all` does.

## rules explain

```
mcnet rules explain <path> --server <name>
```

Says which rule, from which manifest, decides a path relative to `files/`. A path starting with `servers/<name>/files/` is accepted too.

## run

```
mcnet run --server <name> [--allow-missing] [--force] -- <command>...
```

| Option | Meaning |
|---|---|
| `--allow-missing` | Start even if pinned files are missing or differ from their pin. |
| `--force` | Start even if a world's `session.lock` is held. |

See [secrets and run](/mcnet-docs/concepts/secrets/).

## check

```
mcnet check [--write]
```

Checks that the bucket can be listed. `--write` also stores, reads and deletes a test object.

## upload

```
mcnet upload [--server <name> | --all] [--force | --skip]
```

| Option | Meaning |
|---|---|
| `--force` | Upload again what the bucket already has. |
| `--skip` | Leave out, with a warning, jars that are missing or changed, instead of uploading nothing. |

## fetch

```
mcnet fetch [--server <name> | --all] [--force]
```

Puts missing or changed pinned files in place, from a local copy, the bucket or the `url`. `--force` writes even while a server is running.

## prune

```
mcnet prune [--min-age <days>] [--yes]
```

Deletes from the bucket the jars no server pins, after confirmation. `--min-age` defaults to 1.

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
mcnet validate [--server <name> | --all] [--bucket]
```

Checks the network without changing it. With `--server` it skips the checks of the whole network, such as the root `.gitignore`. `--bucket` requires every pinned jar to be in the bucket.

## version

```
mcnet version
```

Prints the version, operating system and architecture.
