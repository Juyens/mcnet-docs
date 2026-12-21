---
title: Crear un servidor
description: Configura un servidor de Paper, guarda sus ajustes en Git y protege las contraseñas.
---

En esta guía vas a crear un servidor de Paper llamado `survival`. Si ya tienes la carpeta de un servidor, [impórtala](/mcnet-docs/es/guides/import/).

Empieza en la carpeta de tu red. Si todavía no tienes una, créala primero.

```sh
mcnet init my-network
cd my-network
```

## Agrega Paper

Crea el servidor con su nombre, la versión de Minecraft y el archivo de inicio. Con `papermc:paper`, mcnet descarga la compilación estable más reciente de Paper y guarda su `url` para que otros equipos puedan obtenerla.

```console
$ mcnet server add survival --minecraft 26.3 --runtime papermc:paper
      Copied servers/survival/files/paper-26.3-277.jar from papermc:paper
     Created manifests/survival/server.rules.json (no rules yet)
      Pinned paper-26.3-277.jar in servers/survival/server.json
     Created servers/survival/server.json
     Created servers/survival/files/.gitignore
    Finished 5 changes
```

Para usar un jar que ya tienes, indica su ruta, por ejemplo `--runtime ../server.jar --loader paper`. Repite `--runtime` por cada archivo de inicio, salvo los plugins.

Para un proxy, usa `--proxy` en lugar de `--minecraft`.

```sh
mcnet server add proxy --proxy --runtime papermc:velocity
```

El servidor se ejecuta en `servers/survival/files/`. En `server.json` encontrarás el hash SHA-256 del jar. El valor depende del archivo que descargaste.

```json
{
  "$schema": "../../schema/server.schema.json",
  "serverVersion": 1,
  "name": "survival",
  "minecraft": "26.3",
  "loader": "paper",
  "runtime": [
    {
      "path": "paper-26.3-277.jar",
      "version": "26.3-277",
      "sha256": "081ed9e93594efaed9a6c74f108d39902fa8a7245cd365fb157ddcf513af52c1",
      "url": "https://fill-data.papermc.io/v1/objects/081ed9e93594efaed9a6c74f108d39902fa8a7245cd365fb157ddcf513af52c1/paper-26.3-277.jar"
    }
  ],
  "plugins": []
}
```

Git ignora los archivos jar. `papermc:` ya guarda una `url`, así que `mcnet fetch` y `mcnet deploy` pueden obtener el jar en otro equipo. Si el jar es tuyo, agrega un enlace público de descarga en el campo `"url"` de su entrada de `runtime` o [súbelo a un bucket](/mcnet-docs/es/guides/bucket/).

Para reutilizar los plugins, los manifiestos y los archivos `git` de `survival`, elige otro nombre para el nuevo servidor y agrega `--from survival`.

## Genera los archivos del servidor

```sh
mcnet run --server survival -- java -jar paper-26.3-277.jar nogui
```

`run` inicia Paper en `servers/survival/files/`. La primera vez, Paper se detiene para que revises el EULA. Si lo aceptas, establece `eula=true` en `eula.txt`. Vuelve a iniciar Paper y detenlo cuando termine de generar el mundo.

Si usas un script de inicio, coloca `start.sh` o `start.bat` en `files/` y agrega una regla `git` para incluirlo.

```sh
mcnet run --server survival -- sh start.sh
```

En Windows, usa `-- cmd /c start.bat`.

## Elige qué archivos guardar

```console
$ mcnet validate --rules
warning[no-rule]: 1 file has no rule
  --> servers/survival/files/config/
   = help: add rules to manifests/survival/server.rules.json, or run with --verbose to list the files

warning[no-rule]: no rule covers this file
  --> servers/survival/files/server.properties
   = help: add a rule to manifests/survival/server.rules.json
...
```

`validate --rules` agrupa por carpeta los archivos que no tienen regla. Edita `manifests/survival/server.rules.json` para incluir tus archivos. Usa `git` para la configuración e `ignore` para los mundos, los registros y las listas de jugadores. Se aplica la primera regla que coincida.

```json
{
  "$schema": "../../schema/manifest.schema.json",
  "manifestVersion": 1,
  "rules": [
    { "path": "server.properties", "to": "git" },
    { "path": "eula.txt", "to": "git" },
    { "path": "start.bat", "to": "git" },
    { "path": "config/**", "to": "git" },
    { "path": "ops.json", "to": "ignore" },
    { "path": "logs/**", "to": "ignore" },
    { "path": "world/**", "to": "ignore" }
  ]
}
```

Después de editar las reglas, vuelve a generar el `.gitignore` del servidor.

```console
$ mcnet rules sync
     Updated servers/survival/files/.gitignore
    Finished 1 change
```

Consulta una ruta para ver qué regla se aplica.

```console
$ mcnet rules explain world/level.dat --server survival
world/level.dat: ignore
  rule world/** in manifests/survival/server.rules.json (rule 7)
```

En este ejemplo, la regla 7 excluye el mundo de Git. Consulta los [patrones](/mcnet-docs/es/concepts/rules/#patrones) para adaptar las reglas.

## Protege las contraseñas

Reemplaza las contraseñas de los archivos `git` por marcadores. Por ejemplo, edita `server.properties`.

```properties
rcon.password=${SURVIVAL_RCON_PASSWORD}
```

Declara la variable junto a `rules` en `manifests/survival/server.rules.json`.

```json
"secrets": [
  { "file": "server.properties", "key": "rcon.password", "env": "SURVIVAL_RCON_PASSWORD" }
]
```

Guarda el valor en `.env` y solo el nombre en `.env.example`. [mcnet run](/mcnet-docs/es/concepts/secrets/) coloca la contraseña al iniciar el servidor y restaura el marcador cuando se detiene.

## Guarda los cambios en Git

Si acabas de crear la red, inicializa Git en la raíz. Corrige los errores de validación antes de hacer el commit.

```sh
mcnet validate
git add -A
git commit -m "Add the survival server"
```

Git incluye `server.json`, el manifiesto, `.gitignore` y los archivos que elegiste. El jar, el mundo y los registros se quedan en tu equipo. Ya puedes [agregar plugins](/mcnet-docs/es/guides/plugins/).
