---
title: Importar un servidor existente
description: Copia un servidor a tu red y elige qué archivos guardar en Git.
---

Detén el servidor para que los archivos no cambien durante la copia. Mantén la carpeta de origen separada de la red y quita los enlaces de la copia que vas a importar. mcnet rechaza los enlaces y las carpetas que se superponen con la red.

## Copia el servidor

Ejecuta este comando dentro de la red. Agrega `--dry-run` para ver qué cambios haría.

```sh
mcnet server import ../old-survival --runtime paper.jar --name survival --minecraft 26.3
```

- Repite `--runtime` por cada archivo de inicio, salvo los plugins. Los archivos deben estar dentro de la carpeta de origen. Si usas rutas relativas, mcnet busca primero ahí.
- Usa `--name` si quieres darle al servidor un nombre distinto al de la carpeta.
- Indica la versión de Minecraft con `--minecraft`. Omite esta opción para un proxy.

mcnet conserva la carpeta original. Copia los archivos, incluidos mundos y registros, a `servers/<name>/files/`. Omite `.gitignore` y sus propios archivos temporales.

Registra los archivos de inicio y todos los jar que están directamente en `plugins/`. Lee el nombre y la versión de cada plugin en `plugin.yml`, `paper-plugin.yml` o `velocity-plugin.json`. Si no logra identificar un plugin, la importación falla.

## Revisa los archivos antes del commit

El servidor y cada plugin empiezan con un manifiesto vacío.

1. Ejecuta `mcnet validate --rules` para detectar archivos sin reglas.
2. Agrega [reglas](/mcnet-docs/es/concepts/rules/) para archivos o carpetas en los manifiestos y ejecuta `mcnet rules sync`.
3. Ejecuta `mcnet validate --git`. Por cada `secret-plaintext`, [declara el secreto](/mcnet-docs/es/concepts/secrets/) y reemplaza su valor por un marcador.
4. Revisa `git status` y haz el commit.
5. [Sube los archivos jar a un bucket](/mcnet-docs/es/guides/bucket/) o agrega una `url` a cada entrada para que otros equipos puedan descargarlos.

## Reutiliza la configuración

```sh
mcnet server add creative --runtime paper.jar --from survival
```

Con `--from`, `creative` recibe los plugins, los manifiestos y los archivos `git` de `survival`. Indica la ruta de tu propio archivo jar de inicio.
