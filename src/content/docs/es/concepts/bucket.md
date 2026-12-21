---
title: El bucket de archivos jar
description: Consulta dónde busca mcnet los archivos jar y cuándo conviene usar un bucket.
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

- `mcnet check` lista el contenido del bucket. Agrega `--write` para subir, leer y eliminar un objeto de prueba.
- `mcnet upload` sube los archivos que faltan en el bucket. Si falta un archivo local o cambió, la operación se detiene a menos que uses `--skip`. Usa `--force` para volver a subir los que ya están en el bucket.
- `mcnet upload --private-only` omite los archivos que tienen `url`, como los de Modrinth. Ahorras espacio, pero si una descarga pública desaparece, el bucket no tendrá una copia.
- `mcnet fetch` restaura los archivos que faltan o cambiaron. Antes de escribir, debe encontrarlos todos. Detén el servidor o usa `--force`.
- `mcnet validate --bucket` comprueba que el bucket tenga todos los archivos jar registrados, también los públicos que `--private-only` omite.

## Eliminar archivos que ya no usas

`mcnet prune` pide confirmación antes de eliminar archivos que ningún servidor usa. Se detiene si no puede leer un servidor o si no hay archivos registrados. Conserva los que subiste hace menos de `--min-age` días (1 por defecto) por si otro equipo los agregó en un commit que aún no descargaste.
