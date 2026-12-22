---
title: Instalación
description: Descarga mcnet o compílalo con Rust y comprueba que funciona.
---

## Compilar desde el código fuente

Instala la versión estable de Rust (1.100 o posterior) y un compilador de C. Clona el [repositorio de mcnet](https://github.com/Juyens/mcnet) y ejecuta este comando desde la raíz para instalar mcnet.

```sh
cargo install --path crates/mcnet --locked
```

## Descargar el ejecutable

Busca el archivo para tu sistema en la [página de versiones](https://github.com/Juyens/mcnet/releases).

| Sistema | Archivo | Nuevo nombre |
|---|---|---|
| Linux | `mcnet-x86_64-linux` | `mcnet` |
| Windows | `mcnet-x86_64-windows.exe` | `mcnet.exe` |

En Linux, dale permisos de ejecución.

```sh
chmod +x mcnet
```

Mueve el archivo con su nuevo nombre a una carpeta de tu `PATH`.

## Comprobar la instalación

```sh
mcnet version
```

Deberías ver la versión, el sistema operativo y la arquitectura, por ejemplo `mcnet 0.6.0 (linux x86_64)`.

## Actualizar mcnet

Si descargaste el ejecutable, la versión 0.2.0 y las posteriores se actualizan solas con este comando.

```sh
mcnet upgrade
```

En Windows, la versión anterior queda al lado como `mcnet.exe.old` hasta la siguiente actualización. Puedes borrarla.

Después, ejecuta `mcnet init` en tu red y haz un commit de los cambios para que los editores reconozcan los campos nuevos. `mcnet validate` te lo recuerda con `schema-stale`.

Si mcnet está en una carpeta que requiere permisos de administrador, ejecuta el comando con esos permisos.

Cuando hay una versión nueva, mcnet te avisa al terminar cualquier comando que ejecutes en una terminal. Consulta GitHub como máximo una vez al día. Para desactivar el aviso, define la variable de entorno `MCNET_NO_UPDATE_NOTICE` con el valor `1`.

## Qué más necesitas

Instala Git para llevar un historial de los cambios y desplegar desde la URL de un repositorio. También necesitas Java para ejecutar Minecraft. mcnet inicia el servidor con el comando que le indiques.
