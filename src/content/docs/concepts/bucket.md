---
title: The jar bucket
description: Find out where mcnet gets jars and when you need a bucket.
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

- `mcnet check` lists the bucket. Add `--write` to upload, read and delete a test object.
- `mcnet upload` sends only missing jars. A missing or changed local file stops the upload unless you use `--skip`. Use `--force` to upload existing objects again.
- `mcnet upload --private-only` leaves out jars with a `url`, such as those from Modrinth. You save space, but if a public download disappears, the bucket has no copy.
- `mcnet fetch` restores missing or changed files. It must find them all before writing any. Stop the server first or use `--force`.
- `mcnet validate --bucket` checks that the bucket contains every pinned jar, including the public ones that `--private-only` leaves out.

## Remove unused jars

`mcnet prune` asks before deleting jars that no server pins. It stops if it can't read a server or finds no pins. It keeps uploads younger than `--min-age` days (default 1) in case another machine has committed a pin you haven't pulled yet.
