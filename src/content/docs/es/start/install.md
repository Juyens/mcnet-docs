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

Deberías ver la versión, el sistema operativo y la arquitectura, por ejemplo `mcnet 0.1.0 (linux x86_64)`.

Instala Git para llevar un historial de los cambios y desplegar desde la URL de un repositorio. También necesitas Java para ejecutar Minecraft. mcnet inicia el servidor con el comando que le indiques.
