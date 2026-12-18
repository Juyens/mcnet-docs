---
title: The jar bucket
description: Keeping pinned jars in an S3-compatible bucket.
---

Jars are not committed to Git. A pin in `server.json` names a file by its SHA-256, and the bytes come from one of these places:

1. another copy on the same machine;
2. the bucket, if one is configured;
3. the pin's `url`, if it has one.

A pin with no `url` that is not in the bucket exists only on your machine. `validate` warns about it with `jar-no-url`.

## The bucket

A bucket is any S3-compatible storage, such as Cloudflare R2. Each jar is stored as `jars/<sha256>.jar`, so uploading never overwrites a different jar and two servers that pin the same jar share it.

The bucket is optional. Without it, `fetch` and `deploy` use local copies and URLs.

## Commands

- `mcnet check` lists the bucket. `--write` also stores, reads and deletes a small test object.
- `mcnet upload` uploads the pinned jars the bucket does not have. If a jar is missing or changed it uploads nothing, unless you pass `--skip`. `--force` uploads again what is already there.
- `mcnet fetch` puts in place every pinned file that is missing or differs from its pin. It writes nothing unless it can get all of them, and refuses a running server unless you pass `--force`.
- `mcnet prune` deletes the jars no server pins, after confirmation. It keeps jars uploaded less than `--min-age` days ago (1 by default), because another machine may have pinned them in a commit you have not pulled. It refuses to run if a server cannot be read or if nothing is pinned.
- `mcnet validate --bucket` also requires every pinned jar to be in the bucket.

See [set up the bucket](/mcnet-docs/guides/bucket/).
