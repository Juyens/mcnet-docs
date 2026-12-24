---
title: Códigos de mensaje
description: Consulta los códigos estables de los mensajes de mcnet.
---

Busca el código entre corchetes después del nivel del mensaje, como en `warning[no-rule]`. En un [informe JSON](/mcnet-docs/es/reference/json-report/), consulta `code`. Una vez publicados, los códigos se mantienen estables.

## Problemas

| Código | Nivel | Significado |
|---|---|---|
| `failed` | error | El comando se detuvo por un error. En texto aparece `error:` sin el código. |
| `no-rule` | warning, info | Ninguna regla coincide con el archivo. |
| `gitignore-stale` | error, warning | El `.gitignore` no coincide con las reglas. En `validate` es un error. |
| `secret-plaintext` | error | Un archivo seleccionado para Git parece contener un secreto o una clave declarada aún tiene un valor real. |
| `secret-missing` | error | Falta el archivo o la clave de un secreto declarado. |
| `jar-hash-mismatch` | error, warning | El hash del archivo no coincide con el registrado. |
| `jar-missing` | error, warning, info | Falta un archivo registrado o no se pudo obtener. |
| `jar-young` | info | `bucket prune` conservó archivos en desuso porque se subieron hace poco. |
| `not-uploaded` | warning | Archivos de una regla `bucket` que cambiaron en este equipo y no se subieron, o un mundo de `world.rules.json` que nunca se subió. |
| `file-missing` | error, info | Un archivo de `bucket.json` no está en este equipo o no se pudo obtener. |
| `file-outdated` | error, warning | Un archivo del bucket es más antiguo que el de la red. |
| `file-conflict` | error, warning | Un archivo del bucket cambió en este equipo y también en la red. |
| `file-not-in-bucket` | error | Con `bucket status`, falta en el bucket un archivo de `bucket.json` o un mundo de `worlds.json`. |
| `bucket-unused` | warning | Con `bucket status`, hay archivos en el bucket que ningún servidor usa. |
| `source-failed` | error, warning | Una fuente falló o devolvió un archivo con otro hash. |
| `rule-unused` | warning, info | La regla no coincide con ningún archivo. |
| `rule-shadowed` | warning, info | Una regla anterior tiene prioridad o es idéntica. |
| `invalid-file` | error | No se puede leer el archivo o su formato es incorrecto. |
| `manifest-missing` | error | Falta un manifiesto que necesita el servidor. |
| `manifest-unused` | warning, info | Ningún servidor o plugin usa el manifiesto, o `plugin add` conservó uno existente. |
| `jar-no-url` | warning, info | El archivo no tiene `url` ni copia en el bucket, o falló la búsqueda de la URL. |
| `url-failed` | warning, info | La `url` de un jar no funciona. Es solo info si el jar está en el bucket. |
| `manifest-empty` | warning | El manifiesto de un plugin que tiene carpeta no contiene reglas. |
| `runtime-renamed` | warning | Un archivo, como un script de inicio, aún nombra el jar que reemplazó `server update`. |
| `schema-stale` | warning | Un archivo de `schema/` no es el de tu versión de mcnet. Ejecuta `mcnet init` para actualizarlo. |
| `jar-unpinned` | error | Hay un jar sin registrar en `plugins/`. |
| `jar-duplicate` | error | Hay dos archivos jar del mismo plugin en `plugins/`. |
| `jar-pin-mismatch` | error | El descriptor del jar indica otro plugin u otra versión. |
| `jar-invalid` | error | No se puede leer el jar. |
| `env-example-missing` | warning | Falta una variable declarada en `.env.example`. |
| `root-gitignore` | error | El `.gitignore` de la raíz permite incluir `.env` o archivos jar en Git. |
| `link` | warning | Hay un enlace entre los archivos del servidor. mcnet no lo sigue. |
| `uncommitted` | warning | El despliegue desde una carpeta local incluye cambios pendientes de commit. |

## Cambios

Estos códigos indican qué cambió o qué cambiaría con `--dry-run`. El nivel es `change` o, para los detalles que muestra `--verbose`, `info`.

| Código | Salida de texto |
|---|---|
| `copy` | Copied |
| `create` | Created |
| `delete` | Deleted |
| `move` | Moved |
| `pin` | Pinned |
| `unpin` | Unpinned |
| `run` | Running |
| `upload` | Uploaded |
| `fetch` | Fetched |
| `update` | Updated |
| `write` | Wrote |
| `deploy` | Deployed |
| `install` | Installed |
