---
title: Comandos
description: Consulta la sintaxis, las opciones y los valores predeterminados de cada comando.
---

## Opciones globales

Puedes usar estas opciones con distintos comandos. Agrega `--dry-run` para revisar los cambios antes de aplicarlos.

| Opción | Uso |
|---|---|
| `--network <folder>` | Elige una red. Por defecto, mcnet busca en la carpeta actual y en las superiores. Con `deploy`, indica el origen directamente. |
| `--env <file>` | Lee este archivo en lugar del `.env` de la red. |
| `--dry-run` | Muestra los cambios sin aplicarlos. |
| `--json` | Escribe un solo [informe JSON](/mcnet-docs/es/reference/json-report/) en la salida estándar. |
| `-q`, `--quiet` | Muestra solo los errores. |
| `-v`, `--verbose` | Incluye los elementos `info` y las listas completas. Omite `--quiet`. |
| `--color <auto\|always\|never>` | Controla cuándo usar colores. El valor predeterminado es `auto`. |
| `--version` | Muestra la versión. |
| `-h`, `--help` | Muestra la ayuda de mcnet o de un comando. |

Confirma las eliminaciones en la terminal. Si no hay terminal o usas `--json`, debes confirmar con `--yes`.

## init

```
mcnet init [folder]
```

Crea una red en la carpeta actual o en la que indiques. Si repites el comando, mcnet actualiza los esquemas y conserva tus archivos `.gitignore`, `.gitattributes` y `.env.example`.

## server list

```
mcnet server list
```

Lista los servidores con su versión de Minecraft, su plataforma (`LOADER`) y la cantidad de plugins.

```console
$ mcnet server list
NAME      MINECRAFT  LOADER    PLUGINS
lobby     26.3       paper     4
proxy     proxy      velocity  3
survival  26.3       not set   37
```

## server add

```
mcnet server add <name> (--minecraft <version> | --proxy) --runtime <file | papermc:<project>[@<version>]>... [--loader <loader>] [--from <server>]
```

| Opción | Uso |
|---|---|
| `--runtime <file>` | Indica al menos un archivo de inicio, o `papermc:<project>` para descargar la compilación estable más reciente de PaperMC. Repite la opción para agregar más. mcnet copia cada archivo a `files/` y registra su hash. Agrega los plugins por separado. |
| `--minecraft <version>` | Versión de Minecraft. Es obligatoria a menos que uses `--proxy` o `--from`. |
| `--proxy` | Crea un proxy, como Velocity, que no tiene versión de Minecraft. |
| `--loader <loader>` | Plataforma que carga los plugins, como `paper` o `velocity`. `plugin add` la usa con Modrinth. Con `papermc:` es el proyecto, a menos que indiques otra. |
| `--from <server>` | Copia los plugins, los manifiestos y los archivos `git` de otro servidor. Hereda su versión de Minecraft y su plataforma a menos que indiques otras. |

## server import

```
mcnet server import <folder> (--minecraft <version> | --proxy) --runtime <file>... [--name <name>] [--loader <loader>]
```

[Importa un servidor](/mcnet-docs/es/guides/import/) para copiar su carpeta, registrar los archivos de inicio y los plugins, y crear manifiestos vacíos. El servidor toma el nombre de la carpeta a menos que uses `--name`.

## server update

```
mcnet server update <name> [--runtime <file | papermc:<project>[@<version>]>] [--minecraft <version>] [--loader <loader>] [--replace <file>]
```

Cambia el jar del servidor, la versión de Minecraft o la plataforma. Detén el servidor primero.

```sh
mcnet server update survival --minecraft 26.3 --runtime papermc:paper
mcnet server update survival --loader paper
```

`--runtime` reemplaza el jar y elimina el anterior. Los mundos, los plugins y la configuración no cambian, así que comprueba que tus plugins admitan la versión nueva. mcnet te avisa con `runtime-renamed` de los scripts de inicio que aún nombran el jar anterior. Si el servidor tiene varios archivos de inicio, indica cuál reemplazar con `--replace`.

## server remove

```
mcnet server remove <name> [--yes]
```

Detén el servidor primero. Al confirmar, mcnet borra `servers/<name>/` y `manifests/<name>/`, incluidos los datos de los mundos.

## plugin list

```
mcnet plugin list [--server <name>]
```

Lista los plugins registrados de todos los servidores, o de uno con `--server`. `SOURCE` es el sitio de la `url` del plugin. Los que muestran `no url` vienen del bucket o solo están en tu equipo; `mcnet validate --sources` te dice cuáles.

```console
$ mcnet plugin list --server survival
NAME       VERSION  SOURCE
LuckPerms  5.5.95   cdn.modrinth.com
Vegas      3.1.0    no url
```

## plugin add, plugin update

```
mcnet plugin add <jar | modrinth:<project>[@<version>]> --server <name> [options]
mcnet plugin update <jar | modrinth:<project>[@<version>]> --server <name> [options]
```

| Opción | Uso |
|---|---|
| `--server <name>` | Nombre del servidor. Es obligatorio. |
| `--name <name>` | Nombre del plugin si el jar no tiene descriptor. |
| `--version <version>` | Versión del plugin si el jar no la indica. |
| `--loader <loader>` | Plataforma de Modrinth, como `paper` o `velocity`. Es obligatoria con `modrinth:` si `server.json` no tiene `loader`. No se admite con archivos locales. |

Usa `add` para registrar un plugin. Solo crea el manifiesto si aún no existe. Usa `update` para reemplazar el jar y conservar el manifiesto.

## plugin remove

```
mcnet plugin remove <name> --server <name> [--yes]
```

Puedes escribir el nombre del plugin en mayúsculas o minúsculas. Al confirmar, mcnet elimina la entrada, el jar, el manifiesto y los archivos que controlan sus reglas, incluidos los datos.

## rules sync

```
mcnet rules sync [--server <name>]
```

Vuelve a generar el `.gitignore` de un servidor con `--server`. Sin esa opción se aplica a todos.

## rules explain

```
mcnet rules explain <path> --server <name>
```

Consulta la regla y el manifiesto que se aplican a una ruta. Usa una ruta relativa a `files/` o incluye el prefijo `servers/<name>/files/`.

## run

```
mcnet run [--server <name>] [--allow-missing] [--force] [-- <command>...]
```

| Opción | Uso |
|---|---|
| `--server <name>` | El servidor. Solo hace falta cuando la red tiene varios. |
| `--allow-missing` | Inicia el servidor con los archivos que hay, sin descargar ninguno. |
| `--force` | Inicia el servidor aunque un mundo mantenga bloqueado `session.lock`. |

Pone el servidor al día como `mcnet fetch` y lo inicia en `files/` con [los secretos ya incorporados](/mcnet-docs/es/concepts/secrets/). Si no indicas un comando, ejecuta el script de `start` en [`server.json`](/mcnet-docs/es/reference/server-json/). Si tampoco está ahí, busca `run.bat` o `start.bat` en Windows, y `run.sh` o `start.sh` en Linux.

Si cambiaste un jar registrado en este equipo, `run` se detiene en lugar de reemplazarlo.

## upload

```
mcnet upload [--server <name>] [--force | --skip]
mcnet upload plugins [--all] [--server <name>] [--force | --skip]
mcnet upload world <name> [--server <name>] [--force]
```

- `upload` sube los jar registrados sin `url` y los archivos de las reglas `bucket`.
- `upload plugins` sube solo los jar.
- `upload world` sube como zip un mundo de `world.rules.json`. El servidor debe estar detenido. Consulta [Compartir un mundo](/mcnet-docs/es/guides/worlds/).

| Opción | Uso |
|---|---|
| `--force` | Sube los archivos aunque ya estén en el bucket y comparte tu copia de los que también cambiaron en la red. |
| `--skip` | Omite los archivos que no se pueden subir, como los jar que faltan o cambiaron, muestra una advertencia y sube el resto. Por defecto, cualquiera de estos problemas detiene la operación. |
| `--all` | Sube también los archivos jar que tienen `url`, aunque se puedan descargar de otro lugar. |

## fetch

```
mcnet fetch [--server <name>] [--force] [--yes]
```

Recupera los archivos jar que faltan o cambiaron y los [archivos del bucket](/mcnet-docs/es/concepts/bucket/#archivos-guardados-en-el-bucket) que faltan o están desactualizados. Los obtiene de una copia local, del bucket o de la `url` del jar. Usa `--force` para escribir con el servidor en marcha.

También:

- Instala los [mundos subidos](/mcnet-docs/es/guides/worlds/) que el servidor no tiene y pregunta antes de reemplazar uno que tiene una versión nueva. Con `--yes` no pregunta. El servidor debe estar detenido.
- Mueve a `plugins/.old/` los plugins que instaló y que la red ya no tiene. Los jar que agregaste a mano se quedan.

## bucket list

```
mcnet bucket list [folder] [--server <name>]
```

Muestra lo que hay en el bucket con los nombres que tiene en tu red. Cada jar aparece en una línea y los archivos de una regla `bucket` se agrupan en otra. Indica una carpeta, relativa a `files/`, para ver su contenido. Agrega `--verbose` para listar todos los archivos.

## bucket status

```
mcnet bucket status
```

Muestra el nombre y el endpoint del bucket, si mcnet puede leer, escribir y eliminar en él, cuánto ocupa y cuántos archivos no usa ningún servidor o faltan. Guarda y elimina un objeto pequeño de prueba, salvo que agregues `--dry-run`. Con una clave que solo puede leer verás `Write  no`.

```console
$ mcnet bucket status
Bucket    my-network-jars
Endpoint  https://<account-id>.r2.cloudflarestorage.com
Read      ok
Write     ok
Delete    ok
Holds     1536 files, 90.9 MB
Unused    none
Missing   none
```

## bucket prune

```
mcnet bucket prune [--min-age <days>] [--yes]
```

Confirma para borrar los archivos jar que ningún servidor usa, los que no aparecen en ningún `bucket.json` y los mundos que no aparecen en ningún `worlds.json`. Por defecto, mcnet conserva los que subiste hace menos de un día.

## world install

```
mcnet world install <name> [--to <folder>] [--server <name>]
```

| Opción | Uso |
|---|---|
| `--to <folder>` | La carpeta que tiene una carpeta por servidor, como en `deploy`. Si no la indicas, el mundo va al servidor de esta red. |
| `--server <name>` | El servidor. Solo hace falta cuando varios declaran el mundo. |

Reemplaza un [mundo declarado](/mcnet-docs/es/guides/worlds/) de un servidor con el que se subió. El servidor debe estar detenido. El mundo anterior se mueve a `.world-backups/`, en la carpeta de `--to` o en `files/` del servidor.

## deploy

```
mcnet deploy <folder | git-url> --server <name>... --to <folder> [--ref <ref>] [--overwrite]
```

| Opción | Uso |
|---|---|
| `--server <name>` | Obligatoria. Repítela para elegir varios servidores. |
| `--to <folder>` | Obligatoria. Cada servidor se guarda en `<folder>/<server>/`. |
| `--ref <ref>` | Rama o etiqueta. Solo se admite con una URL de Git. |
| `--overwrite` | Permite escribir en una carpeta que ya contiene archivos. |

Consulta cómo funciona el [despliegue](/mcnet-docs/es/concepts/deploy/).

## validate

```
mcnet validate [--server <name>] [--rules] [--sources] [--jars] [--git]
```

Revisa la red sin modificar archivos. Por defecto muestra un resumen con el comando que detalla cada problema.

```console
$ mcnet validate
Rules    2 warnings  mcnet validate --rules
Sources  ok
Jars     1 error     mcnet validate --jars
Git      ok
```

Cada opción responde una pregunta en detalle. Puedes combinarlas o usar `--verbose` para verlo todo.

| Opción | Pregunta |
|---|---|
| `--rules` | ¿Todos los archivos tienen una regla? Avisa de los que no tienen y de los manifiestos de plugins vacíos. |
| `--sources` | ¿Los demás equipos pueden obtener cada jar? Comprueba que cada `url` funcione, sin descargar el jar, y que los que no tienen estén en el bucket. |
| `--jars` | ¿Los jar de `plugins/` son los de `server.json`? Encuentra los que no están registrados, cambiaron o están duplicados. |
| `--git` | ¿Puedes hacer el commit? Encuentra secretos, un `.gitignore` desactualizado y archivos del bucket que olvidaste subir. |

Usa `--server` para revisar un solo servidor y omitir las comprobaciones generales de la red, como la del `.gitignore` de la raíz.

## upgrade

```
mcnet upgrade
```

Reemplaza mcnet por la última versión publicada en GitHub, después de comprobar su SHA-256. Puedes ejecutarlo desde cualquier carpeta. Agrega `--dry-run` para saber si hay una versión nueva sin instalarla.

## version

```
mcnet version
```

Consulta la versión, el sistema operativo y la arquitectura.
