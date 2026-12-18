---
title: Install
description: Build mcnet from source or download a release binary.
---

## From source

You need a current stable Rust (1.100 or later) and a C compiler. From a clone of [the repository](https://github.com/Juyens/mcnet-rust):

```sh
cargo install --path crates/mcnet --locked
```

## Release binaries

The [releases](https://github.com/Juyens/mcnet-rust/releases) page holds `mcnet-x86_64-linux` and `mcnet-x86_64-windows.exe`. Download the one for your system, rename it to `mcnet` (`mcnet.exe` on Windows) and put it in your `PATH`. On Linux, make it executable:

```sh
chmod +x mcnet
```

## Check the installation

```sh
mcnet version
```

It prints the version, the operating system and the architecture, such as `mcnet 0.1.0 (linux x86_64)`.

## Other tools

- **Git** to version the network, and for `deploy` from a repository URL.
- **Java** to run the servers. mcnet starts the command you give it.
