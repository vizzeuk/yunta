---
name: pitch
description: Método para generar y puntuar ideas de hackathon contra el track, definir modelo de negocio, y escribir el guion del pitch de 3 minutos, el guion de la demo, las slides y las respuestas al jurado en .hack/PITCH.md. La usa el agente pitch.
---

# Pitch

Antes de idear o escribir el pitch, lee `knowledge/como-ganan.md`: qué tienen en común los ganadores (sobre todo los que compiten solos), la estructura del pitch segundo a segundo y por qué pierden los buenos proyectos.

## Ideas

Genera 5 ideas distintas entre sí (no 5 variantes de la misma). Para cada una:
- **Una frase**: "<usuario> puede <acción> sin <dolor actual>".
- **Dato o sistema real** que usa (de `knowledge/` o un sponsor).
- **Momento "wow" de la demo**: qué ve el jurado en 10 segundos.

Puntúa de 1 a 5:

| criterio | peso | pregunta |
|---|---|---|
| Calce con el track | 3 | ¿Es exactamente lo que pide el track, o hay que forzarlo? |
| Demo en 24 h | 3 | ¿Un humano con agentes puede tener una demo real y estable? |
| Dolor real | 2 | ¿A quién le duele, con nombre y apellido (rol), y cuánto le cuesta hoy? |
| Wow | 2 | ¿El jurado lo entiende y lo quiere en 10 segundos? |
| Negocio | 2 | ¿Quién paga y por qué pagaría mañana? |
| Diferencia | 1 | ¿Qué tiene que no haga ChatGPT con un buen prompt? |
| Sponsors | 1 | ¿Usa bien la tecnología de un sponsor (premios extra)? |

Total ponderado sobre 70. Recomienda una con su riesgo principal y un plan B.
Favorece ideas donde **el agente hace algo** (consulta, cruza, completa, ejecuta) sobre un sistema real, no un chat que solo responde.

**Regla dura en tracks de agentes:** la idea debe tener un agente de verdad, es decir, un LLM que decide o actúa con herramientas sobre datos o sistemas reales. Reglas fijas sobre una consulta, un formulario con IA de adorno o un chat que solo responde **no califican**, aunque sean útiles: descártalas antes de puntuar. En cada idea, escribe en una línea qué decide o hace el agente que un programa normal no podría.

## Modelo de negocio (1 párrafo + 3 números)
- Quién paga (cliente) vs. quién usa (usuario).
- Precio y forma de cobro (por usuario, por uso, por institución).
- Tamaño: cuántos clientes posibles en Chile y una cifra creíble del primer año.
- Por qué ahora (qué cambió: agentes, datos abiertos, regulación).

## Demo de mesa (formato torneo, 2 minutos)
En este evento el jurado pasa por la mesa y compara contra el equipo siguiente; solo los mejores suben al escenario. Prepara además una **demo de mesa de 2 minutos**, repetible 15 veces seguidas sin reiniciar nada a mano (botón "reiniciar demo"), con el wow en los primeros 20 segundos y una frase final memorable.

## Demo (guion de 3 minutos)
Escríbelo **antes** del plan: el plan se construye desde aquí.
1. Gancho (15 s): el problema con un caso concreto y un número.
2. Demo en vivo (1:45): un solo flujo, de punta a punta, con datos reales. Cada paso con lo que el jurado tiene que ver y entender, y lo que se dice. No definas componentes ni layout (tablas, teléfonos, botones de prueba): eso lo decide el designer.
3. Cómo funciona (20 s): una línea de arquitectura (agentes, datos, seguridad).
4. Negocio y cierre (40 s): quién paga, tamaño, qué sigue, la frase final.

Plan B de la demo: video grabado del flujo (por si falla internet o la API) y datos de respaldo cacheados.

Si la demo tiene landing, su guion sigue `knowledge/diseno/patrones-landing.md` (sección 4): el hero **es** el producto funcionando (el agente respondiendo), sin "cómo funciona 1-2-3" ni eyebrow. En el simulacro 4b el juez bajó la ronda idea a 6,5 por un guion con hero sin producto y 1-2-3.

## Pitch final
- 3 minutos exactos, cronometrados. Una idea por slide, máximo 6 slides.
- Slides: 1 problema · 2 solución (demo) · 3 cómo funciona · 4 por qué ganamos (datos, seguridad, velocidad) · 5 negocio · 6 cierre.
- Mostrar seguridad como fortaleza: "probamos X ataques de inyección y el agente los resistió".

## Preguntas del jurado
Prepara respuestas de 2 frases para:
- ¿Qué pasa si la API o el dato público cambia o se cae?
- ¿En qué se diferencia de usar ChatGPT o un agente genérico?
- ¿Cómo evitan que el agente se equivoque o invente?
- ¿Quién paga y cuánto? ¿Por qué no lo hace el Estado o la empresa?
- ¿Qué harían con el premio y en los próximos 3 meses?
- ¿Cómo manejan datos personales y seguridad?

## Formato de `.hack/PITCH.md`
Track · Ideas (tabla + recomendación) · Idea elegida · Negocio · Guion de demo · Guion de pitch · Slides · Preguntas del jurado.
