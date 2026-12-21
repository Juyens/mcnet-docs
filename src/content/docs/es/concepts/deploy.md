---
title: Despliegue
description: Prepara una carpeta local para cada servidor de producción.
---

```sh
mcnet deploy . --server survival --to /srv/minecraft
```

Este comando prepara `survival` en `/srv/minecraft/survival/`. Cada servidor tiene su propia carpeta `<to>/<server>/`.

## Elige el origen

- Indica una carpeta de red para usar los archivos tal como están. mcnet incluye los cambios pendientes de commit y te avisa con `uncommitted`.
- Indica una URL de Git para clonar el último commit en una carpeta temporal. Con una URL puedes usar `--ref <ref>` para elegir una rama o etiqueta. Git no pedirá credenciales de forma interactiva. Configura una clave de despliegue o un gestor de credenciales. mcnet rechaza las URL que incluyen credenciales.

## Revisa qué se va a desplegar

mcnet copia los archivos seleccionados por las reglas `git` y agrega los archivos jar registrados y los que aparecen en `bucket.json`. Excluye `manifests/` y `server.json`.

Los archivos de destino contienen los valores reales de los secretos. Solo necesitas las variables de los servidores que elegiste. Usa el archivo `.env` de la red o indica otro con `--env`. Las variables de entorno tienen prioridad.

## Actualiza un servidor

Usa `--dry-run` para ejecutar las comprobaciones y obtener los archivos jar y los del bucket sin escribir en el destino. mcnet revisa el despliegue antes de escribir y prepara cada carpeta nueva por separado antes de moverla a su ubicación final.

Por defecto, la carpeta de destino debe estar vacía o no existir. Si ya contiene archivos, detén el servidor antes de usar `--overwrite`. mcnet rechaza la operación si algún mundo mantiene bloqueado `session.lock`.

Con `--overwrite`, mcnet solo escribe los archivos que cambiaron y no borra nada. Si encuentra otro jar de un plugin registrado en `plugins/`, lo mueve a `plugins/.old/`.
