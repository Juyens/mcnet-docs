---
title: Set up the bucket
description: Share pinned jars across machines using S3-compatible storage.
---

## Create a bucket

Choose an S3-compatible service. This example uses Cloudflare R2. Create a bucket and an access key with permission to list, read, write and delete objects.

## Configure access

Add these settings to the network's `.env` so other machines can fetch jars and deploy servers with the same configuration.

```sh
MCNET_BUCKET_ENDPOINT=https://<account-id>.r2.cloudflarestorage.com
MCNET_BUCKET_NAME=my-network-jars
MCNET_BUCKET_ACCESS_KEY_ID=...
MCNET_BUCKET_SECRET_ACCESS_KEY=...
```

Use the provider's endpoint without a path or bucket name. Set all four variables together or leave them all unset. R2 accepts the default `MCNET_BUCKET_REGION` of `auto`. Set a region if your provider requires one.

Environment variables override `.env`. Keep bucket credentials in `.env` because `run` skips `MCNET_` entries from that file but inherits exported variables. List just the names with blank values in `.env.example`.

## Test access and upload jars

```sh
mcnet check --write
mcnet upload
mcnet validate --bucket
```

The first command writes, reads and deletes a test object. The next two upload missing jars and check that the bucket has every jar your network needs.

## Fetch jars on another machine

```sh
git clone <your repository>
cd <your repository>
# copy the .env here
mcnet fetch
```

Supply the new machine's `.env` before running `mcnet fetch`.

## Preview and remove unused jars

:::caution
Pull the latest changes first. If a jar appears only in a commit you haven't pulled, `prune` may treat it as unused.
:::

```sh
mcnet prune --dry-run
mcnet prune
```

Review the preview before confirming the deletion.
