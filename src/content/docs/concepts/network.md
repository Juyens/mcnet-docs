---
title: The network repository
description: The folders of a network and what goes in Git.
---

A network is a folder, normally a Git repository, with this layout:

```
my-network/
├── .env                      values of secrets and settings, never committed
├── .env.example              the variable names, with empty values
├── .gitattributes
├── .gitignore
├── schema/
│   ├── server.schema.json
│   └── manifest.schema.json
├── manifests/
│   └── survival/
│       ├── server.rules.json
│       └── plugins/
│           └── LuckPerms.json
└── servers/
    └── survival/
        ├── server.json
        └── files/            the server folder itself
            └── .gitignore    generated from the rules
```

- `server.json` pins the runtime files and plugin jars of a server. See [its format](/mcnet-docs/reference/server-json/).
- `files/` is the folder the server runs in.
- `manifests/` says which files of `files/` go to Git and which values are secret. See [manifests](/mcnet-docs/reference/manifests/).
- `schema/` holds JSON schemas for editors. The presence of `schema/server.schema.json` is what marks the root of a network.

## Finding the network

Commands look for the network in the current folder and then in its parents. `--network <folder>` names it instead. `deploy` takes it as its first argument.

## What `init` writes

`mcnet init [folder]` creates the folders, the schemas, a root `.gitignore` that ignores `.env` and `*.jar`, a `.gitattributes` with `* -text` so Git never converts line endings, and `.env.example`. Running it again keeps your files and refreshes the schemas.

## Server names

A server name is up to 32 lowercase letters, digits, `-` and `_`, starting with a letter or digit. It is also the name of the folders under `servers/` and `manifests/`.

## Changes

Every command that writes accepts `--dry-run`, which shows the changes without making them.
