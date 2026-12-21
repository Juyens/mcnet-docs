---
title: Set up the bucket
description: Share jars and other files kept out of Git using S3-compatible storage.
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

To share one bucket between several networks, give each one its own `MCNET_BUCKET_PREFIX`, such as `drimtim`. mcnet then keeps that network's files under `drimtim/` and never sees, or prunes, the others'.

Environment variables override `.env`. Keep bucket credentials in `.env` because `run` skips `MCNET_` entries from that file but inherits exported variables. List just the names with blank values in `.env.example`.

## Test access and upload jars

```sh
mcnet bucket status
mcnet upload
mcnet validate --sources
```

The first command shows whether this machine can read, write and delete in the bucket. The next two upload missing jars and check that other machines can get every jar your network needs.

## Fetch jars on another machine

```sh
git clone <your repository>
cd <your repository>
# copy the .env here
mcnet fetch
```

Supply the new machine's `.env` before running `mcnet fetch`.

## Share files that can't go in Git

Purchased models and textures don't belong in a public repository. Send them to the bucket with a rule in the plugin's manifest, before any broader rule.

```json
"rules": [
  { "path": "plugins/BetterModel/config.yml", "to": "git" },
  { "path": "plugins/BetterModel/models/**", "to": "bucket" },
  { "path": "plugins/BetterModel/**", "to": "ignore" }
]
```

Apply the rule and upload the files. Then commit the manifest, the `.gitignore` and the `servers/<server>/bucket.json` that `upload` creates.

```sh
mcnet rules sync
mcnet upload
```

Everyone else gets the files with `git pull` and `mcnet fetch`. `mcnet deploy` includes them too.

Run `mcnet upload` again whenever you add, edit or delete one of these files, and commit `bucket.json`. `validate` warns with `not-uploaded` if you forget.

## Preview and remove unused files

:::caution
Pull the latest changes first. If a file appears only in a commit you haven't pulled, `bucket prune` may treat it as unused.
:::

```sh
mcnet bucket prune --dry-run
mcnet bucket prune
```

Review the preview before confirming the deletion.
