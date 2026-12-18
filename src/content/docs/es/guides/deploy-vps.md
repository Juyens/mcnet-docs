---
title: Desplegar en un VPS
description: Prepara y actualiza servidores de producción en un VPS con Linux.
---

Ejecuta mcnet en el VPS porque `deploy` escribe en una carpeta local.

## Prepara el VPS

1. [Instala mcnet](/mcnet-docs/es/start/install/), Git y Java.
2. Agrega una `url` a cada jar registrado o [súbelo a un bucket](/mcnet-docs/es/guides/bucket/) para que el VPS pueda descargarlo.
3. Concede acceso de lectura al repositorio con una clave de despliegue o un gestor de credenciales.
4. Guarda los secretos de producción y los ajustes `MCNET_BUCKET_*` en un archivo de entorno fuera de las carpetas de destino. Limita el acceso a la cuenta que ejecuta los servidores.

```sh
chmod 600 /home/mc/production.env
```

## Despliega los servidores

```sh
mcnet --env /home/mc/production.env deploy git@github.com:you/my-network.git \
  --server survival --server proxy --to /home/mc/servers
```

El comando crea una carpeta por servidor en `/home/mc/servers/` con los secretos ya incorporados. Agrega `--ref <tag>` para elegir una etiqueta en lugar de la rama predeterminada.

Inicia cada servidor como de costumbre. Por ejemplo, si el archivo se llama `paper.jar`, ejecuta estos comandos.

```sh
cd /home/mc/servers/survival
java -jar paper.jar nogui
```

Usa el gestor de servicios del sistema para iniciar y supervisar los servidores en producción. mcnet termina cuando los archivos están listos.

## Actualiza un servidor

Detén el servidor y revisa los archivos que cambiarían con `--dry-run --verbose`. Luego ejecuta el despliegue con `--overwrite`.

```sh
mcnet --env /home/mc/production.env deploy git@github.com:you/my-network.git \
  --server survival --to /home/mc/servers --overwrite
```

Este comando actualiza `survival`. Los mundos, registros y datos de plugins que excluiste con las reglas quedan intactos. Los jar anteriores de los plugins registrados pasan a `plugins/.old/`. Si eliminaste un archivo del repositorio, borra manualmente la copia del servidor.
