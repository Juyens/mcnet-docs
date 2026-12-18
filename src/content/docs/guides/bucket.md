---
title: Set up the bucket
description: Configure an S3-compatible bucket and upload the pinned jars.
---

The bucket lets other machines, and `deploy`, get your jars. Any S3-compatible storage works; the examples use Cloudflare R2.

## Create it

Create a bucket and an access key that can list, read, write and delete objects in it.

## Configure

Add the settings to the `.env` of the network:

```sh
MCNET_BUCKET_ENDPOINT=https://<account-id>.r2.cloudflarestorage.com
MCNET_BUCKET_NAME=my-network-jars
MCNET_BUCKET_ACCESS_KEY_ID=...
MCNET_BUCKET_SECRET_ACCESS_KEY=...
```

- The endpoint is only the provider's URL, without the bucket name or a path.
- `MCNET_BUCKET_REGION` defaults to `auto`, which R2 takes. Set it for services that need a region.
- Set all four variables or none. A partial configuration is an error.

Environment variables with the same names win over the `.env`. `MCNET_` variables are never passed to a server.

Add the names, with empty values, to `.env.example`, so others know what to set.

## Check and upload

```sh
mcnet check --write
mcnet upload
mcnet validate --bucket
```

## Get the jars on another machine

```sh
git clone <your repository>
cd <your repository>
# copy the .env here
mcnet fetch
```

## Clean up

When jars are no longer pinned by any server, delete them from the bucket:

```sh
mcnet prune --dry-run
mcnet prune
```

Run `prune` from an up to date copy of the network: a jar pinned only in a commit you have not pulled counts as unused.
