---
title: Códigos de salida
description: Interpreta el resultado de mcnet en tus scripts.
---

Usa el código de salida para decidir si tu script debe continuar. Las advertencias por sí solas no hacen que el comando falle.

| Código | Significado |
|---|---|
| `0` | El comando terminó correctamente. |
| `1` | El comando falló o informó de al menos un error. |
| `2` | Revisa si hay opciones desconocidas o faltan argumentos. |

## Al iniciar un servidor

`run` normalmente devuelve el código de salida del servidor. En Unix, si una señal detuvo el servidor, el código es 128 más el número de la señal.

mcnet devuelve `1` si falla una comprobación, si no puede restaurar los marcadores o si recibe un código fuera del intervalo de 0 a 255.
