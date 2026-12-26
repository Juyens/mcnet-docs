---
title: Compartir un mundo
description: Construye un mundo en tu equipo, súbelo al bucket como zip y obtenlo en otros equipos y en producción.
---

Los mundos pertenecen a cada servidor, por eso `deploy` nunca los toca. Para compartir uno que construiste en tu equipo, como un hub, súbelo al [bucket](/mcnet-docs/es/guides/bucket/). Los demás equipos lo obtienen con `mcnet fetch`, y en producción lo instalas tú.

## Declara el mundo

Crea `manifests/<server>/world.rules.json`. Solo se pueden subir o reemplazar los mundos de este archivo.

```json
{
  "$schema": "../../schema/worlds.schema.json",
  "worldsVersion": 1,
  "worlds": [
    {
      "name": "hub",
      "world": ["dimensions/minecraft/hub"],
      "files": ["plugins/WorldGuard/worlds/hub/regions.yml"]
    }
  ]
}
```

| Campo | Uso |
|---|---|
| `name` | El nombre que usas en los comandos. |
| `world` | Carpetas o archivos dentro de la carpeta del mundo. mcnet toma su nombre de `level-name` en `server.properties`. |
| `files` | Otras carpetas o archivos que viajan con el mundo, relativos a `files/`. |
| `note` | Texto opcional para las personas. |

Un mundo necesita al menos una ruta. Las rutas deben ir a `ignore` o no tener regla, porque `deploy` ya instala las demás. Si una ruta no existe, la subida se detiene.

## Súbelo

Detén primero tu servidor local para que ningún archivo quede a medio escribir.

```sh
mcnet upload world hub
```

mcnet guarda el zip en `worlds/<sha256>.zip` y anota su hash en `servers/<server>/worlds.json`. Haz un commit con los dos archivos. Un mundo que no cambió no se vuelve a subir.

## Obtenlo en otro equipo

Después de `git pull`, ejecuta `mcnet fetch`, o `mcnet run` para iniciar también el servidor. Si el servidor no tiene el mundo, mcnet lo instala. Si hay una versión nueva de uno que ya tiene, pregunta antes de reemplazarlo y mueve el tuyo a `.world-backups/`, en `files/` del servidor.

Si respondes que no, no vuelve a preguntar hasta que haya otra versión. Para instalarlo después, ejecuta `mcnet world install hub`.

:::note
Dos versiones de un mundo no se pueden mezclar. Acuerden quién construye en él en cada momento.
:::

## Instálalo en producción

Detén el servidor de producción y ejecuta esto en una copia actualizada de la red. `--to` es la carpeta que usas con `mcnet deploy`.

```sh
mcnet world install hub --to /srv/minecraft
```

:::caution
Cada ruta declarada se reemplaza completa. Lo que se construyó o cambió ahí en producción deja de estar en el servidor.
:::

mcnet comprueba el zip antes de cambiar nada. Mueve el mundo anterior a `.world-backups/<server>/`, en la carpeta de `--to`, y nunca lo elimina, así que borra tú las copias antiguas. Si la instalación falla, devuelve el mundo anterior a su lugar.

Agrega `--dry-run` para comprobar el zip con el servidor en marcha.
