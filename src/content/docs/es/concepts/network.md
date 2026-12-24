---
title: El repositorio de la red
description: Ubica los archivos de cada servidor, los manifiestos y la configuración de la red.
---

Una red es una carpeta que normalmente administras con Git. Así se organizan los archivos de un servidor llamado `survival`.

```
my-network/
├── .env                      values of secrets and settings, never committed
├── .env.example              the variable names, with empty values
├── .gitattributes
├── .gitignore
├── schema/
│   ├── server.schema.json
│   ├── manifest.schema.json
│   └── worlds.schema.json
├── manifests/
│   └── survival/
│       ├── server.rules.json
│       └── plugins/
│           └── LuckPerms.json
└── servers/
    └── survival/
        ├── server.json
        └── files/            the server folder itself
            └── .gitignore    generated from the rules
```

- El servidor se ejecuta en `files/`. Su archivo [server.json](/mcnet-docs/es/reference/server-json/) indica qué versiones de los archivos de inicio y de los plugins necesita.
- Edita los [manifiestos](/mcnet-docs/es/reference/manifests/) de `manifests/` para elegir qué archivos guardar y qué valores mantener en secreto.
- Los esquemas JSON de `schema/` te ayudan a editar los archivos. mcnet reconoce la raíz de la red por la presencia de `schema/server.schema.json`.

## Seleccionar una red

mcnet busca primero en la carpeta actual y luego en las carpetas superiores. Usa `--network <folder>` para elegir otra red. Con `deploy`, indica el origen como primer argumento.

## Inicializar una carpeta

`mcnet init [folder]` crea las carpetas, los esquemas y `.env.example`. El `.gitignore` de la raíz excluye `.env` y `*.jar`. La regla `* -text` de `.gitattributes` evita que Git cambie los finales de línea.

Puedes ejecutar `init` otra vez para actualizar los esquemas y conservar los demás archivos. Usa `--dry-run` para ver los cambios de cualquier comando que escriba archivos antes de aplicarlos.

## Elegir un nombre

Usa hasta 32 letras minúsculas, dígitos, guiones o guiones bajos. Empieza con una letra o un dígito. mcnet usa el mismo nombre para las carpetas del servidor en `servers/` y `manifests/`.
