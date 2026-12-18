---
title: Secretos y run
description: Usa marcadores para las contraseñas y proporciona sus valores al iniciar el servidor.
---

Reemplaza cada secreto de los archivos que guardas en Git por `${VARIABLE}`. Guarda el valor en una variable de entorno o en `.env`.

## Declara el secreto

Agrega una entrada a `secrets` en el manifiesto que controla el archivo.

```json
"secrets": [
  { "file": "server.properties", "key": "rcon.password", "env": "SURVIVAL_RCON_PASSWORD" }
]
```

- En `file`, indica la ruta de un archivo YAML, JSON o `.properties` dentro de `files/`.
- En `key`, indica la clave que quieres modificar. Separa las claves anidadas con puntos, como en `proxies.velocity.secret`.
- Para `env`, elige un nombre de variable en mayúsculas. mcnet se reserva los nombres que empiezan con `MCNET_`.

mcnet solo cambia el valor. Conserva los comentarios, el orden de las claves, los demás ajustes y los finales de línea.

## Configura los valores

Git ignora el archivo `.env` de la raíz de la red. Usa `--env <file>` si prefieres otro archivo. Escribe una entrada `KEY=value` por línea. Puedes usar comillas simples o dobles para los valores y anteponer `export ` a las claves. mcnet omite las líneas vacías y las que empiezan con `#`.

Las variables de entorno tienen prioridad. mcnet omite los valores secretos en sus informes y mensajes de error.

## Inicia el servidor

```sh
mcnet run --server survival -- java -jar paper.jar nogui
```

1. mcnet comprueba si algún mundo mantiene bloqueado `session.lock`. En ese caso, se detiene a menos que uses `--force`.
2. Compara cada archivo con su hash. Usa `--allow-missing` para recibir advertencias si faltan archivos o si cambiaron.
3. Antes de escribir los secretos, comprueba que todos los que declaraste tengan un valor.
4. Ejecuta tu comando en la carpeta `files/` del servidor. Las rutas relativas como `./start.sh` parten de ahí. Si solo indicas el nombre del programa, mcnet lo busca en `PATH`. El proceso hereda tu entorno y recibe las variables adicionales de `.env`, salvo las que empiezan con `MCNET_`.
5. Cuando termina el proceso, incluso si falla, mcnet restaura los marcadores y normalmente devuelve el [código de salida del servidor](/mcnet-docs/es/reference/exit-codes/).

:::caution
Si mcnet se cierra de forma inesperada, los valores reales pueden quedar en el disco. La próxima vez que ejecutes `run`, mcnet restaurará primero los marcadores. Revisa los archivos con `mcnet validate` antes de hacer un commit.
:::

## Busca secretos expuestos

`validate` informa de un error `secret-plaintext` si una clave declarada aún contiene un valor real. También busca posibles contraseñas, tokens y copias de los secretos declarados en los archivos seleccionados para Git.
