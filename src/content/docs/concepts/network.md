---
title: The network repository
description: Find server files, manifests and settings in your network.
---

A network is a folder you usually keep in Git. Here's where to find the files for a server called `survival`.

```
my-network/
├── .env                      values of secrets and settings, never committed
├── .env.example              the variable names, with empty values
├── .gitattributes
├── .gitignore
├── schema/
│   ├── server.schema.json
│   ├── manifest.schema.json
│   └── worlds.schema.json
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

- Start the server in `files/`. Its [server.json](/mcnet-docs/reference/server-json/) records the exact startup files and plugin jars it needs.
- Edit [manifests](/mcnet-docs/reference/manifests/) under `manifests/` to choose which files to track and which values to keep secret.
- Use the JSON schemas in `schema/` for editor support. mcnet identifies the network root by `schema/server.schema.json`.

## Select a network

mcnet checks your current folder, then each parent folder. Use `--network <folder>` to select another network. For `deploy`, supply the source as the first argument.

## Initialize a folder

`mcnet init [folder]` creates the folders, schemas and `.env.example`. The root `.gitignore` excludes `.env` and `*.jar`. The `* -text` setting in `.gitattributes` keeps Git from changing line endings.

Run `init` again to refresh the schemas while keeping your other files. Use `--dry-run` to preview changes with any command that writes files.

## Name a server

Use up to 32 lowercase letters, digits, hyphens or underscores. Start with a letter or digit. mcnet uses this name for both folders under `servers/` and `manifests/`.
