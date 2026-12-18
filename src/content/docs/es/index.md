---
title: Qué es mcnet
description: Administra los archivos, las versiones y los secretos de tus servidores de Minecraft con Git.
---

Con mcnet puedes guardar la configuración de varios servidores de Minecraft en un mismo repositorio de Git. Tú decides qué archivos incluir. Los mundos, los registros y los datos de los plugins pueden quedarse en el equipo donde corre cada servidor.

## ¿Qué se guarda en Git?

- **Configuración**. Las [reglas](/mcnet-docs/es/concepts/rules/) de cada servidor y plugin indican qué archivos guardar.
- **Versiones de los archivos jar**. Cada entrada de [server.json](/mcnet-docs/es/reference/server-json/) incluye el hash SHA-256 del archivo. Así puedes recuperar la misma versión en otro equipo desde una URL o un [bucket compatible con S3](/mcnet-docs/es/concepts/bucket/).
- **Secretos**. En el repositorio solo aparecen marcadores como `${VARIABLE}`. Cuando [inicias el servidor en tu equipo](/mcnet-docs/es/concepts/secrets/), mcnet coloca los valores reales y restaura los marcadores al detenerse el servidor.

## ¿Por dónde empiezo?

[Instala mcnet](/mcnet-docs/es/start/install/) y luego [importa un servidor de Paper](/mcnet-docs/es/start/first-steps/) o [crea uno nuevo](/mcnet-docs/es/guides/create-server/). Revisa los archivos con `mcnet validate` antes de hacer un commit.

Para pasar a producción, ejecuta [deploy](/mcnet-docs/es/guides/deploy-vps/) en el equipo donde vas a alojar los servidores. mcnet prepara una carpeta local por cada servidor que elijas. Tú te encargas de instalar Java, administrar los procesos en segundo plano y los reinicios, y hacer copias de seguridad de los mundos.
