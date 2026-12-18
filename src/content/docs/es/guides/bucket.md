---
title: Configurar el bucket
description: Comparte archivos jar entre equipos con almacenamiento compatible con S3.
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

Las variables de entorno tienen prioridad sobre `.env`. Guarda las credenciales en `.env` porque `run` omite las variables `MCNET_` de ese archivo, pero hereda las que exportes en tu entorno. En `.env.example`, deja los valores en blanco.

## Prueba el acceso y sube los archivos

```sh
mcnet check --write
mcnet upload
mcnet validate --bucket
```

El primer comando escribe, lee y elimina un objeto de prueba. Los otros dos suben los archivos que faltan y comprueban que el bucket tenga todos los que necesita la red.

## Descarga los archivos en otro equipo

```sh
git clone <your repository>
cd <your repository>
# copy the .env here
mcnet fetch
```

Coloca el archivo `.env` en el nuevo equipo antes de ejecutar `mcnet fetch`.

## Revisa y elimina los archivos en desuso

:::caution
Descarga primero los últimos cambios del repositorio. Si un archivo solo aparece en un commit que aún no tienes, `prune` puede considerarlo en desuso.
:::

```sh
mcnet prune --dry-run
mcnet prune
```

Revisa la lista del primer comando antes de confirmar la eliminación.
