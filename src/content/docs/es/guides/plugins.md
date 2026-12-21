---
title: Agregar plugins
description: Instala un plugin desde un archivo local o desde Modrinth, actualízalo o elimina sus archivos.
---

Detén el servidor antes de empezar. mcnet no modifica los plugins de un servidor en marcha. Elige una de estas opciones para agregar un jar a `files/plugins/` y crear su manifiesto.

## Instala un jar local

```sh
mcnet plugin add ~/Downloads/LuckPerms-Bukkit-5.5.95.jar --server survival
```

mcnet lee el nombre y la versión en `plugin.yml`, `paper-plugin.yml` o `velocity-plugin.json`. Si el jar no tiene descriptor, indica `--name` y `--version`.

mcnet también busca el hash en Modrinth. Si encuentra el archivo, guarda la `url` de descarga en su entrada.

## Instala desde Modrinth

```sh
mcnet plugin add modrinth:luckperms --server survival --loader paper
mcnet plugin add modrinth:luckperms@5.5.95 --server survival --loader paper
```

Elige el primer comando para instalar la versión estable más reciente compatible con tu plataforma y tu versión de Minecraft. Usa el segundo para indicar un ID o número de versión de Modrinth. Puedes omitir `--loader` si el `server.json` del servidor tiene un `loader`.

## Guarda la configuración del plugin

El manifiesto nuevo no tiene reglas. Inicia el servidor una vez y ejecuta `mcnet validate --rules` para encontrar los archivos que creó el plugin. Agrega reglas a `manifests/survival/plugins/<Name>.json` y ejecuta `mcnet rules sync`.

## Actualiza un plugin

```sh
mcnet plugin update modrinth:luckperms --server survival --loader paper
```

mcnet actualiza el jar, la versión, el hash y la `url` sin modificar el manifiesto. El nombre del plugin debe coincidir. Para cambiarlo, elimina el plugin y vuelve a agregarlo.

## Elimina un plugin

:::caution
Se borrarán el jar, el manifiesto y todos los archivos cuya primera regla coincidente pertenezca a ese manifiesto, incluidos los datos del plugin. Revisa la lista con `--dry-run` antes de continuar.
:::

```sh
mcnet plugin remove LuckPerms --server survival
```

mcnet pide confirmación a menos que uses `--yes`. Si quedan archivos en `plugins/<Name>/` porque el manifiesto no los controlaba, mcnet te avisa.
