---
title: Exit codes
description: What mcnet returns to the shell.
---

Check the exit code in scripts to decide whether to continue. Warnings alone count as success.

| Code | Meaning |
|---|---|
| `0` | The command succeeded. |
| `1` | A command failed or reported at least one error. |
| `2` | Check for unknown options or missing arguments. |

## When you start a server

`run` normally passes the server's exit code back to your shell. On Unix, add 128 to the signal number if a signal stopped the server.

Expect `1` if mcnet fails a check, can't restore placeholders or gets a code outside the range 0 to 255.
