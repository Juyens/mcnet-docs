---
title: Install
description: Download mcnet or build it with Rust, then check your installation.
---

## Build from source

Install stable Rust 1.100 or later and a C compiler. Clone the [mcnet repository](https://github.com/Juyens/mcnet) and run this from its root to install the CLI.

```sh
cargo install --path crates/mcnet --locked
```

## Use a release binary

On the [releases page](https://github.com/Juyens/mcnet/releases), look for the file for your system.

| System | Download | Rename to |
|---|---|---|
| Linux | `mcnet-x86_64-linux` | `mcnet` |
| Windows | `mcnet-x86_64-windows.exe` | `mcnet.exe` |

On Linux, make the file executable.

```sh
chmod +x mcnet
```

Move the renamed file to a folder in your `PATH`.

## Check your installation

```sh
mcnet version
```

You should see the version, operating system and architecture, for example `mcnet 0.5.0 (linux x86_64)`.

## Update mcnet

If you installed a release binary, version 0.2.0 or later can update itself.

```sh
mcnet upgrade
```

On Windows, the previous version stays next to it as `mcnet.exe.old` until the next upgrade. You can delete it.

Then run `mcnet init` in your network and commit the changes, so that editors know the new fields. `mcnet validate` reminds you with `schema-stale`.

If mcnet is in a folder that needs administrator permissions, run the command with them.

When a newer version exists, mcnet says so after the command you run in a terminal. It asks GitHub once a day at most. To turn this off, set the environment variable `MCNET_NO_UPDATE_NOTICE` to `1`.

## What else you need

Install Git to track changes and deploy from a Git URL. Install Java to run Minecraft. mcnet uses the command you give it to start the server.
