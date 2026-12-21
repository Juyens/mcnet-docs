---
title: Configurar el bucket
description: Comparte archivos jar y otros que no van en Git con almacenamiento compatible con S3.
---

## Crea un bucket

Elige un servicio compatible con S3. En este ejemplo usamos Cloudflare R2. Crea un bucket y una clave de acceso con permisos para listar, leer, escribir y eliminar objetos.

## Configura el acceso

Agrega estos ajustes al archivo `.env` de la red. Con ellos, otros equipos también podrán descargar los archivos jar y desplegar los servidores.

```sh
MCNET_BUCKET_ENDPOINT=https://<account-id>.r2.cloudflarestorage.com
MCNET_BUCKET_NAME=my-network-jars
MCNET_BUCKET_ACCESS_KEY_ID=...
MCNET_BUCKET_SECRET_ACCESS_KEY=...
```

Usa la URL del servicio sin rutas ni el nombre del bucket. Configura las cuatro variables juntas o deja las cuatro sin definir. R2 acepta `auto`, el valor predeterminado de `MCNET_BUCKET_REGION`. Indica una región si tu proveedor lo requiere.

Para compartir un bucket entre varias redes, dale a cada una su propio `MCNET_BUCKET_PREFIX`, por ejemplo `drimtim`. mcnet guarda entonces los archivos de esa red en `drimtim/` y nunca ve ni elimina los de las demás.

Las variables de entorno tienen prioridad sobre `.env`. Guarda las credenciales en `.env` porque `run` omite las variables `MCNET_` de ese archivo, pero hereda las que exportes en tu entorno. En `.env.example`, deja los valores en blanco.

## Prueba el acceso y sube los archivos

```sh
mcnet bucket status
mcnet upload
mcnet validate --sources
```

El primer comando muestra si este equipo puede leer, escribir y eliminar en el bucket. Los otros dos suben los archivos que faltan y comprueban que los demás equipos puedan obtener todos los que necesita la red.

## Descarga los archivos en otro equipo

```sh
git clone <your repository>
cd <your repository>
# copy the .env here
mcnet fetch
```

Coloca el archivo `.env` en el nuevo equipo antes de ejecutar `mcnet fetch`.

## Comparte archivos que no pueden ir en Git

Los modelos y las texturas que compraste no deben estar en un repositorio público. Envíalos al bucket con una regla en el manifiesto del plugin, antes de cualquier regla más general.

```json
"rules": [
  { "path": "plugins/BetterModel/config.yml", "to": "git" },
  { "path": "plugins/BetterModel/models/**", "to": "bucket" },
  { "path": "plugins/BetterModel/**", "to": "ignore" }
]
```

Aplica la regla y sube los archivos. Después, haz un commit con el manifiesto, el `.gitignore` y el archivo `servers/<server>/bucket.json` que crea `upload`.

```sh
mcnet rules sync
mcnet upload
```

Los demás obtienen los archivos con `git pull` y `mcnet fetch`. `mcnet deploy` también los incluye.

Cada vez que agregues, edites o elimines uno de estos archivos, vuelve a ejecutar `mcnet upload` y haz un commit de `bucket.json`. Si lo olvidas, `validate` te avisa con `not-uploaded`.

## Revisa y elimina los archivos en desuso

:::caution
Descarga primero los últimos cambios del repositorio. Si un archivo solo aparece en un commit que aún no tienes, `bucket prune` puede considerarlo en desuso.
:::

```sh
mcnet bucket prune --dry-run
mcnet bucket prune
```

Revisa la lista del primer comando antes de confirmar la eliminación.
