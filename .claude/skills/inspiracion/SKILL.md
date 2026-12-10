---
name: inspiracion
description: Vicente manda una inspiración de diseño (imagen pegada, link de un dashboard o landing, nombre de una librería o una idea) y el designer la convierte en una opción nueva en /brand, aplicada al contenido real del producto, para votarla.
argument-hint: "[link, librería o descripción; la imagen va pegada en el mensaje]"
disable-model-invocation: true
---

# Inspiración de Vicente

Inspiración recibida:

$ARGUMENTS

(Si Vicente pegó imágenes en el mensaje, también son parte de la inspiración.)

Eres el líder. Lanza al `designer` con esta tarea (skill `brand-kit`, sección 6):
1. Analizar qué hace buena a la inspiración (layout, tipografía, color, densidad, movimiento). Si es un link, capturarla con Playwright en `.hack/shots/ref-<nombre>.png`; si es una librería, revisar `knowledge/diseno/` o su documentación. Si es una imagen, el designer no la ve directamente: descríbesela con detalle en el encargo.
2. Convertirla en **una opción nueva en `/brand`**, aplicada al contenido real del producto, junto a lo que ya está elegido. No es una copia: es esa idea en nuestro producto.
3. Avisar a Vicente con el link a la sección nueva de `/brand` para que la vote.

Mientras el designer trabaja, el resto del equipo sigue con lo suyo. Responde a Vicente en una línea: qué entendiste de la inspiración y cuándo estará la opción.
