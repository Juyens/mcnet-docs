---
title: El bucket
description: Consulta dónde busca mcnet los archivos jar y otros archivos que no van en Git, y cuándo conviene usar un bucket.
---

Git ignora los archivos jar. Cada entrada de `server.json` identifica un archivo por su hash SHA-256. Para encontrar una copia que coincida, mcnet consulta estas fuentes en orden.

1. Otra copia en el mismo equipo
2. Tu bucket compatible con S3, si lo configuraste
3. La `url` de la entrada, si tiene una

Si el archivo no tiene `url` y tampoco está en el bucket, es posible que otro equipo no pueda obtenerlo. `validate` te avisa con `jar-no-url`.

## Cuándo usar un bucket

Si te bastan las copias locales y las URL, puedes usar `fetch` y `deploy` sin un bucket. Para archivos privados, [configura un bucket](/mcnet-docs/es/guides/bucket/) en un servicio como Cloudflare R2.

Cada archivo se guarda en `jars/<sha256>.jar`. Los servidores que usan el mismo archivo comparten una copia. Si cambia el contenido, cambia la clave.

## Administrar los archivos jar

- `mcnet bucket status` muestra si mcnet puede leer, escribir y eliminar en el bucket, y avisa de los archivos que ningún servidor usa.
- `mcnet upload` sube los jar sin `url` que faltan en el bucket y los archivos de las reglas `bucket`. Si falta un archivo local o cambió, la operación se detiene a menos que uses `--skip`. Usa `--force` para volver a subir los que ya están en el bucket.
- `mcnet upload plugins` sube solo los jar. Agrega `--all` para incluir los que tienen `url`, como los de Modrinth. Ocupan más espacio, pero el bucket conserva una copia si una descarga pública desaparece.
- `mcnet fetch` restaura los archivos que faltan o cambiaron. Antes de escribir, debe encontrarlos todos. Detén el servidor o usa `--force`.
- `mcnet validate --sources` comprueba que cada jar tenga una `url` que funcione o una copia en el bucket.

## Archivos guardados en el bucket

Una [regla `bucket`](/mcnet-docs/es/concepts/rules/) se aplica a los archivos que el servidor necesita y que no pueden ir en Git. `mcnet upload` guarda cada uno en `files/<sha256>` y anota su hash en `servers/<server>/bucket.json`, que debes incluir en un commit.

```json
{
  "bucketVersion": 1,
  "files": {
    "plugins/BetterModel/models/demon_knight.bbmodel": "2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae"
  }
}
```

En un repositorio público, cualquiera puede ver los nombres y los hashes de `bucket.json`, pero no los archivos.

mcnet recuerda la última versión que cada equipo subió o descargó. Así distingue un archivo que editaste de uno desactualizado.

| Tu copia | `mcnet upload` | `mcnet fetch` |
|---|---|---|
| Nueva o editada | La sube | La conserva |
| Eliminada | La quita de la red | La restaura |
| Desactualizada | Se detiene | La reemplaza |
| Editada aquí y en la red | Se detiene | La conserva |

Si un archivo cambió en ambos lados, elimina el tuyo y ejecuta `mcnet fetch` para usar la versión de la red, o ejecuta `mcnet upload --force` para compartir la tuya.

## Mundos

El bucket también puede llevar un mundo que construiste en tu equipo, en `worlds/<sha256>.zip`. Tú eliges cuáles y subes cada uno por su nombre. Consulta [Llevar un mundo a producción](/mcnet-docs/es/guides/worlds/).

## Ver qué hay en el bucket

El bucket solo guarda hashes. `mcnet bucket list` muestra los nombres que tienen en tu red.

```console
$ mcnet bucket list
bucket my-network-jars: 90.9 MB

Jars: 2 files, 65.7 MB
  55.4 MB  plugins/MythicMobs.jar
  10.3 MB  plugins/ProtocolLib.jar

Files of bucket rules: 1475 files, 25.2 MB
  16.0 MB    63 files  plugins/BetterModel/models/**
   9.2 MB  1412 files  resourcepack-assets/**
```

Para ver el contenido de una carpeta, indícala en el comando, por ejemplo `mcnet bucket list resourcepack-assets`. Si hay archivos que ningún servidor usa, la última línea indica cuántos son.

## Eliminar archivos que ya no usas

`mcnet bucket prune` pide confirmación antes de eliminar los archivos jar que ningún servidor usa, los que no aparecen en ningún `bucket.json` y los mundos que no aparecen en ningún `worlds.json`. Se detiene si no puede leer un servidor o si no hay archivos registrados. Conserva los que subiste hace menos de `--min-age` días (1 por defecto) por si otro equipo los agregó en un commit que aún no descargaste.
