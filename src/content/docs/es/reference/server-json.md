---
title: server.json
description: Consulta el formato de servers/<server>/server.json.
---

Abre `servers/<server>/server.json` para ver qué archivos espera encontrar mcnet. Cada hash SHA-256 identifica el archivo exacto que debe recuperar. La URL y los hashes de este ejemplo son ilustrativos.

```json
{
  "$schema": "../../schema/server.schema.json",
  "serverVersion": 1,
  "name": "survival",
  "minecraft": "26.3",
  "loader": "paper",
  "start": { "windows": "run.bat", "linux": "run.sh" },
  "runtime": [
    {
      "path": "paper.jar",
      "version": "26.3",
      "sha256": "cf57fea13cc0ef2999a1a7e9a4680699f31a53532e5d4247b82f99035f6534f0",
      "url": "https://example.com/paper.jar"
    }
  ],
  "plugins": [
    {
      "name": "LuckPerms",
      "path": "plugins/LuckPerms-Bukkit-5.5.95.jar",
      "version": "5.5.95",
      "sha256": "6f53a51422c9097bb7697e882c4e57dcf62687c2a816d5132214abe972a6aad4"
    }
  ]
}
```

| Campo | Obligatorio | Significado |
|---|---|---|
| `$schema` | No | Esquema para el editor. |
| `serverVersion` | Sí | Versión del formato, `1`. |
| `name` | Sí | Nombre del servidor. Debe coincidir con la carpeta. |
| `minecraft` | No | Versión de Minecraft. Un proxy no tiene. |
| `proxy` | No | `true` si es un proxy, como Velocity. |
| `loader` | No | Plataforma que carga los plugins, con su nombre en Modrinth, como `paper` o `velocity`. |
| `start` | No | Script con el que `mcnet run` inicia el servidor en `windows` y en `linux`, relativo a `files/`. |
| `runtime` | Sí | Archivos de inicio registrados, salvo los plugins. La lista puede estar vacía. |
| `plugins` | Sí | Archivos jar de los plugins registrados. La lista puede estar vacía. |

## Archivos de inicio (`runtime`)

| Campo | Obligatorio | Significado |
|---|---|---|
| `path` | Sí | Ruta relativa a `files/` con `/` como separador. |
| `version` | No | Texto libre que mcnet no interpreta. |
| `sha256` | Sí | Hash SHA-256 del archivo en 64 dígitos hexadecimales. |
| `url` | No | Enlace público de descarga por `http` o `https`. |

## Archivos jar de los plugins (`plugins`)

| Campo | Obligatorio | Significado |
|---|---|---|
| `name` | Sí | Nombre del plugin y de su manifiesto. Admite letras, dígitos, `_`, `-` y puntos. |
| `path` | Sí | `plugins/<file>.jar`. |
| `version` | Sí | Versión del plugin. |
| `sha256` | Sí | Hash SHA-256 del jar. |
| `url` | No | Enlace público de descarga del jar. |

Usa solo los campos de estas tablas. Los nombres de plugins y las rutas de archivos deben ser únicos. Al buscar duplicados, mcnet no distingue entre mayúsculas y minúsculas.
