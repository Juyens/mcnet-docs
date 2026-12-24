---
title: The bucket
description: Find out where mcnet gets jars and other files kept out of Git, and when you need a bucket.
---

Git skips jars. Instead, each entry in `server.json` pins a file by its SHA-256 hash. To find a matching copy, mcnet checks these sources in order.

1. Another copy on the same machine
2. Your S3-compatible bucket, if configured
3. The entry's `url`, if present

If a jar has no `url` and is missing from the bucket, another machine may have no way to get it. `validate` reports `jar-no-url`.

## When to use a bucket

If local copies and URLs cover your needs, `fetch` and `deploy` work without a bucket. For private jars, [set up a bucket](/mcnet-docs/guides/bucket/) with a service such as Cloudflare R2.

Each jar lives at `jars/<sha256>.jar`. Servers that use the same jar share one copy. A different build gets a different key.

## Manage jars

- `mcnet bucket status` shows whether mcnet can read, write and delete in the bucket, and warns about files no server uses.
- `mcnet upload` sends the jars without a `url` that the bucket does not have, and the files of `bucket` rules. A missing or changed local file stops the upload unless you use `--skip`. Use `--force` to upload existing objects again.
- `mcnet upload plugins` sends only jars. Add `--all` to include those with a `url`, such as the ones from Modrinth. They take more space, but the bucket keeps a copy if a public download disappears.
- `mcnet fetch` restores missing or changed files. It must find them all before writing any. Stop the server first or use `--force`.
- `mcnet validate --sources` checks that every jar has a `url` that works or a copy in the bucket.

## Files kept in the bucket

A [`bucket` rule](/mcnet-docs/concepts/rules/) covers files that the server needs but that can't go in Git. `mcnet upload` stores each one at `files/<sha256>` and writes its hash to `servers/<server>/bucket.json`, which you commit.

```json
{
  "bucketVersion": 1,
  "files": {
    "plugins/BetterModel/models/demon_knight.bbmodel": "2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae"
  }
}
```

In a public repository, anyone can see the names and hashes in `bucket.json`, but not the files.

mcnet remembers the version each machine last uploaded or fetched, so it can tell a file you edited from one that is out of date.

| Your copy | `mcnet upload` | `mcnet fetch` |
|---|---|---|
| New or edited | Uploads it | Keeps it |
| Deleted | Removes it from the network | Restores it |
| Out of date | Stops | Replaces it |
| Edited here and in the network | Stops | Keeps it |

If a file changed on both sides, delete yours and run `mcnet fetch` to take the network's version, or run `mcnet upload --force` to share yours.

## Worlds

The bucket can also carry a world you built on your machine, at `worlds/<sha256>.zip`. You choose which ones and upload each by name. See [Move a world to production](/mcnet-docs/guides/worlds/).

## See what the bucket holds

The bucket only stores hashes. `mcnet bucket list` shows the names your network gives them.

```console
$ mcnet bucket list
bucket my-network-jars: 90.9 MB

Jars: 2 files, 65.7 MB
  55.4 MB  plugins/MythicMobs.jar
  10.3 MB  plugins/ProtocolLib.jar

Files of bucket rules: 1475 files, 25.2 MB
  16.0 MB    63 files  plugins/BetterModel/models/**
   9.2 MB  1412 files  resourcepack-assets/**
```

To look inside a folder, pass it to the command, as in `mcnet bucket list resourcepack-assets`. If some files are not used by any server, the last line counts them.

## Remove unused files

`mcnet bucket prune` asks before deleting jars that no server pins, files that no `bucket.json` lists and worlds that no `worlds.json` lists. It stops if it can't read a server or finds no pins. It keeps uploads younger than `--min-age` days (default 1) in case another machine has committed a change you haven't pulled yet.
