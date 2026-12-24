---
title: Primeros pasos
description: Importa un servidor de Paper, elige qué guardar en Git e inicia el servidor en tu equipo.
---

Detén el servidor de Paper para que los archivos no cambien durante la copia. Si todavía no tienes uno, [crea un servidor](/mcnet-docs/es/guides/create-server/).

En este ejemplo, la carpeta `old-survival` contiene `paper.jar`, `server.properties`, `eula.txt`, `config/`, LuckPerms y sus datos en `plugins/`, un mundo y los registros. La cantidad y el tamaño de los archivos pueden variar.

## Crea la red

Desde la carpeta que contiene `old-survival`, crea la red e inicializa Git dentro de ella.

```console
$ mcnet init my-network
     Created servers/.gitkeep
     Created manifests/.gitkeep
     Created schema/server.schema.json
     Created schema/manifest.schema.json
     Created schema/worlds.schema.json
     Created .gitignore
     Created .gitattributes
     Created .env.example
    Finished 8 changes
$ cd my-network
$ git init
```

## Importa el servidor

```console
$ mcnet server import ../old-survival --runtime paper.jar --name survival --minecraft 26.3
      Copied 8 files (292 B) from /home/you/old-survival into servers/survival/files/
      Pinned paper.jar in servers/survival/server.json
      Pinned LuckPerms 5.5.95 in servers/survival/server.json
     Created servers/survival/server.json
     Created manifests/survival/server.rules.json (no rules yet)
     Created manifests/survival/plugins/LuckPerms.json (no rules yet)
     Created servers/survival/files/.gitignore
    Finished 7 changes
```

mcnet copia el servidor sin modificar la carpeta original. Usa `--runtime` por cada archivo de inicio, salvo los plugins. Si indicas una ruta relativa, mcnet busca primero en la carpeta de origen.

## Elige qué guardar en Git

Al principio no hay reglas, así que Git ignora los archivos importados. Revisa cuáles necesitan una regla.

```console
$ mcnet validate --rules
warning[no-rule]: no rule covers this file
  --> servers/survival/files/server.properties
   = help: add a rule to manifests/survival/server.rules.json
...
Rules    6 warnings
```

En `manifests/survival/server.rules.json`, incluye la configuración y el archivo del EULA. Deja el mundo y los registros en el servidor.

```json
{
  "$schema": "../../schema/manifest.schema.json",
  "manifestVersion": 1,
  "rules": [
    { "path": "server.properties", "to": "git" },
    { "path": "eula.txt", "to": "git" },
    { "path": "config/**", "to": "git" },
    { "path": "world/**", "to": "ignore" },
    { "path": "logs/**", "to": "ignore" }
  ]
}
```

En `manifests/survival/plugins/LuckPerms.json`, coloca primero la regla para la configuración. Así la regla general solo excluye los demás archivos.

```json
{
  "$schema": "../../../schema/manifest.schema.json",
  "manifestVersion": 1,
  "rules": [
    { "path": "plugins/LuckPerms/config.yml", "to": "git" },
    { "path": "plugins/LuckPerms/**", "to": "ignore" }
  ]
}
```

Vuelve a generar el `.gitignore` del servidor para aplicar las reglas.

```console
$ mcnet rules sync
     Updated servers/survival/files/.gitignore
    Finished 1 change
```

## Evita guardar la contraseña de RCON en Git

Vuelve a validar la red. Como ahora incluyes `server.properties` en Git, mcnet busca secretos en ese archivo.

```console
$ mcnet validate --git
error[secret-plaintext]: possible secret in a file tracked by Git
  --> servers/survival/files/server.properties (key rcon.password)
   = help: declare it in secrets and use ${VARIABLE} instead of the value
...
```

Reemplaza la contraseña en `server.properties` por un marcador.

```properties
rcon.password=${SURVIVAL_RCON_PASSWORD}
```

Agrega esta entrada junto a `rules` en `server.rules.json`.

```json
"secrets": [
  { "file": "server.properties", "key": "rcon.password", "env": "SURVIVAL_RCON_PASSWORD" }
]
```

Guarda la contraseña en `.env`, que Git ignora. En `.env.example`, deja el valor en blanco para que los demás sepan qué variable configurar.

```sh
# .env
SURVIVAL_RCON_PASSWORD=the-real-password

# .env.example
SURVIVAL_RCON_PASSWORD=
```

## Haz el commit e inicia el servidor

Corrige los errores de validación antes de hacer el commit.

```console
$ mcnet validate
$ git add .
$ git commit -m "Add the survival server"
$ mcnet run --server survival -- java -jar paper.jar nogui
```

Mientras el servidor está en marcha, `server.properties` contiene la contraseña real. Cuando se detiene, mcnet restaura el marcador.

Git ignora los archivos jar. Si `mcnet validate --sources` te avisa que un archivo no tiene `url`, agrega una `url` a su entrada o [configura un bucket](/mcnet-docs/es/guides/bucket/) para que otros equipos puedan descargarlo.
