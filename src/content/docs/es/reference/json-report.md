---
title: El informe de --json
description: Interpreta el informe JSON que genera cada comando.
---

Usa `--json` en tus scripts para leer un único informe en la salida estándar. Con `run`, la salida del servidor se dirige a la salida de error estándar. Los errores de uso, como la falta de un argumento, siguen apareciendo en texto plano.

```json
{
  "command": "validate",
  "ok": false,
  "dryRun": false,
  "items": [
    {
      "level": "error",
      "code": "gitignore-stale",
      "topic": "git",
      "server": "survival",
      "path": "servers/survival/files/.gitignore",
      "message": "the .gitignore does not match the rules",
      "help": "run mcnet rules sync --server survival"
    }
  ],
  "data": { "topics": ["rules", "sources", "jars", "git"], "servers": ["survival"], "noRule": { "survival": {} } }
}
```

| Campo | Significado |
|---|---|
| `command` | Comando ejecutado, como `validate` o `plugin add`. |
| `ok` | `true` si ningún elemento indica un error. |
| `dryRun` | `true` si solo se planearon los cambios. |
| `items` | Hallazgos y acciones del comando. |
| `data` | Resultado específico del comando. |

## Interpretar un elemento

| Campo | Significado |
|---|---|
| `level` | `error`, `warning`, `info` o `change`. |
| `code` | [Código estable](/mcnet-docs/es/reference/codes/). |
| `topic` | En `validate`, la pregunta que responde: `rules`, `sources`, `jars` o `git`. Se omite si el problema afecta a toda la red. |
| `server` | Servidor al que se refiere el elemento, si corresponde. |
| `path` | Archivo o carpeta, con `/` como separador. |
| `message` | Qué ocurrió. |
| `help` | Cómo resolverlo. |

mcnet omite `server`, `path`, `message` y `help` cuando no corresponden. Incluye todos los elementos `info` incluso sin `--verbose`.

En tus scripts, compara el campo `code` porque el texto del mensaje puede cambiar.

## Consultar los datos de cada comando

| Comando | Campos |
|---|---|
| `init` | `root` |
| `server list` | `servers` (cada elemento incluye `name`, `minecraft`, `proxy`, `loader`, `plugins`; `null` si no está definido) |
| `server import` | `server`, `files`, `plugins` (cantidad) |
| `server update` | `server`, `minecraft`, `loader`, `runtime` (archivos de inicio registrados) |
| `plugin list` | `plugins` (cada elemento incluye `server`, `name`, `version`, `path`, `url`) |
| `plugin add`, `update`, `remove` | `server`, `plugin`, `version`, `path`, `sha256`, `url`, `previous` (`version`, `path`, `sha256` o `null`) |
| `rules sync` | `servers` |
| `rules explain` | `server`, `path`, `destination`, `reason` y, si se aplicó una regla, `rule`, `manifest`, `owner`, `position` |
| `run` | `server`, `command`, `exitCode` (`null` si el servidor no se ejecutó) |
| `bucket list` | `server`, `path`, `jars`, `files` y `worlds` (cada elemento incluye `path`, `servers`, `sha256`, `size`, `rule`), `unused` (cada elemento incluye `key`, `size`; es `null` si pides un solo servidor o carpeta) |
| `bucket status` | `bucket`, `endpoint`, `prefix`, `write` y `delete` (`true`, `false` o `null` si no se probó), `objects`, `bytes`, `unused` y `missing` (cantidades, o `null` si no se puede leer un servidor) |
| `upload` | `uploaded` (hashes), `present` (cantidad) |
| `upload world`, `world install` | `server`, `world`, `sha256`, `files` (cantidad), `bytes` (tamaño del zip); si la instalación reemplazó un mundo, también `backup` |
| `bucket prune` | `deleted` (hashes), `bytes`, `young` (cantidad) |
| `deploy` | `source`, `to`, `servers` (cada elemento incluye `server`, `target`, `files`, `jars`, `secrets`, `moved`) |
| `validate` | `topics` (preguntas respondidas), `servers`, `noRule` (archivos sin regla agrupados por servidor y luego por carpeta) |
| `version` | `version`, `os`, `arch` |

Si el comando no aparece en la tabla o se detuvo antes de generar datos, `data` contiene un objeto vacío. Una comprobación que terminó puede devolver datos aunque haya detectado errores.

En `rules explain`, `reason` puede ser `rule`, `no-rule`, `gitignore`, `jar`, `env` o `internal`.
