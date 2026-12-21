---
title: Manifiestos
description: Consulta el formato de server.rules.json y de los manifiestos de los plugins.
---

Usa `manifests/<server>/server.rules.json` para el servidor y `manifests/<server>/plugins/<name>.json` para cada plugin. Ambos formatos tienen los mismos campos. Este ejemplo incluye `server.properties` en Git, excluye los datos del mundo y declara la contraseña de RCON.

```json
{
  "$schema": "../../schema/manifest.schema.json",
  "manifestVersion": 1,
  "rules": [
    { "path": "server.properties", "to": "git" },
    { "path": "world/**", "to": "ignore", "note": "world data" }
  ],
  "secrets": [
    { "file": "server.properties", "key": "rcon.password", "env": "SURVIVAL_RCON_PASSWORD" }
  ]
}
```

| Campo | Obligatorio | Significado |
|---|---|---|
| `$schema` | No | Esquema para el editor. En un manifiesto de plugin usa `../../../schema/manifest.schema.json`. |
| `manifestVersion` | Sí | Versión del formato, `1`. |
| `rules` | Sí | Lista ordenada de [reglas](/mcnet-docs/es/concepts/rules/). Puede estar vacía. |
| `secrets` | No | Lista de [secretos](/mcnet-docs/es/concepts/secrets/). |

## Seleccionar archivos con reglas

| Campo | Obligatorio | Significado |
|---|---|---|
| `path` | Sí | [Patrón](/mcnet-docs/es/concepts/rules/#patrones) relativo a `files/`. |
| `to` | Sí | `git`, `ignore` o `bucket`. |
| `note` | No | Texto libre que aparece en `rules explain`. |

## Declarar secretos

| Campo | Obligatorio | Significado |
|---|---|---|
| `file` | Sí | Ruta de un archivo `.yml`, `.yaml`, `.json` o `.properties` relativa a `files/`. |
| `key` | Sí | Clave dentro del archivo. Separa las claves anidadas con puntos. |
| `env` | Sí | Nombre de variable en mayúsculas que no empiece con `MCNET_`. |

Usa solo los campos de estas tablas. mcnet rechaza las declaraciones duplicadas de una misma clave en el mismo archivo.
