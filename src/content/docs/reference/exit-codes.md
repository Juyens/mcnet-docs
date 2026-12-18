---
title: Exit codes
description: What mcnet returns to the shell.
---

| Code | Meaning |
|---|---|
| `0` | Success. Warnings do not change it. |
| `1` | A command failed or reported at least one error. |
| `2` | The command line is wrong, such as an unknown option or a missing argument. |

`run` returns the exit code of the server process. On Unix, a server ended by a signal gives 128 plus the signal number. It returns `1` when mcnet's own checks fail, when the placeholders cannot be put back, or when the server's code does not fit in 0 to 255.
