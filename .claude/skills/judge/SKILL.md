---
name: judge
description: Rúbrica y procedimiento para juzgar un producto de hackathon como el jurado - criterios oficiales ponderados, valor real, diferenciación contra lo que ya existe, experiencia de la demo - y formato de .hack/JUDGE.md con puntaje, por qué perderíamos y las 3 mejoras de mayor impacto (o un rediseño cuando la calidad visual lo pide). La usa el agente judge.
---

# Juicio de producto

## Tipo de ronda

| Ronda | Cuándo | Qué juzgas | Sin producto todavía |
|---|---|---|---|
| idea | Después del plan (H+1) | La idea y el guion de la demo | Sí: juzgas lo que promete el guion |
| producto | Primer deploy (H+6) y antes de congelar (H+17) | El producto real recorriendo el guion | No |
| pitch | Ensayo (H+21) | El pitch con la demo | No |

## 0. La prueba del extraño (primero, antes de leer el guion)
En las rondas producto y pitch, **antes** de leer PITCH.md, abre la URL en frío como alguien que no sabe nada (Playwright, 1440×900, captura `.hack/shots/judge-extrano.png`). Mira la primera pantalla 10 segundos y escribe sin adornar:
1. ¿Qué es esto? 2. ¿Para quién? 3. ¿Qué hizo por mí? 4. ¿Qué hago ahora?
Si no puedes responder las 4 con certeza, **claridad o calidad de la demo queda en 5 como máximo** y el veredicto es "No gana aún". Escribe tus 4 respuestas tal cual en JUDGE.md: si no coinciden con BRIEF.md, ese es el hallazgo principal.

## 1. Puntúa a ciegas (antes de leer rondas anteriores)

### A. Criterios oficiales
Toma los criterios y pesos de `.hack/TRACK.md`. Si TRACK.md no los trae, usa la rúbrica publicada del evento (deck del kickoff, ver `knowledge/jurado-y-angulos.md`): **Impacto 35 %, Creatividad 25 %, Funcionalidad 25 %, Complejidad técnica 15 %**. Creatividad castiga explícitamente "una copia de herramientas que ya existen": busca si otros equipos ya publicaron la misma idea.

**Formato torneo:** el jurado pasa por la mesa y compara cada demo contra la del equipo siguiente. Juzga también si la demo se puede repetir en 2 minutos, muchas veces seguidas, sin fallar, y si se recuerda mejor que la del vecino. Puntúa cada uno de 1 a 10 **con evidencia** (qué viste).

### B. Lente de valor (siempre, además de los criterios oficiales)
| Pregunta | Qué buscas |
|---|---|
| ¿A quién le importa de verdad? | Un usuario concreto con un dolor que hoy le cuesta tiempo o plata. "Los ciudadanos" no cuenta. |
| ¿Ya existe? | Busca en la web soluciones iguales o parecidas (Chile y el mundo). Si existe, ¿qué hace esto distinto? |
| ¿Por qué no basta ChatGPT? | Qué hace el producto que un chat genérico con un buen prompt no puede: datos reales, acciones, integración. |
| ¿Se entiende en 10 segundos? | Si al ver la primera pantalla no entiendes qué hace, el jurado tampoco. |
| ¿Por qué ganaría a 100 equipos? | Una razón concreta. Si no la hay, es el hallazgo principal. |

Puntúa la lente de valor de 1 a 10 y **pésala igual que el criterio oficial más pesado**.

**Regla dura en tracks de agentes:** si no hay un agente de verdad (un LLM que decide o actúa con herramientas; no reglas fijas ni IA de adorno), la lente de valor es como máximo 4 y el veredicto es "No gana aún", sea cual sea el total. Dilo como el primer motivo de "Por qué perderíamos".

### C. Experiencia de la demo (rondas producto y pitch)
Recorre el guion de la demo en la app real, en tu propio servidor (`NEXT_DIST_DIR=.next-verify pnpm exec next start -H 127.0.0.1 -p 3102`, si existe el build; si no, el de desarrollo con pocas requests), con Playwright y capturas en `.hack/shots/judge-*.png`:
- **Segundos hasta el "wow":** cuánto tarda en mostrar algo valioso.
- **Momentos rotos o confusos:** errores, cargas largas sin feedback, textos de relleno, datos falsos.
- **Primera impresión visual (D, con puntaje propio de 1 a 10):** compárala con la referencia elegida: ábrela al lado de `.hack/shots/ref-*.png` y de la línea **Marca** de BRIEF.md (si no existen, con una pantalla de Mercury, Ramp, Linear o Stripe; ver `knowledge/diseno/patrones-app.md` y `patrones-landing.md`). Si la tuya se ve más plana, más gris o más "admin" que la referencia, D ≤ 6. ¿Se ve como un producto de una startup financiada en 2026, o como un panel de administración genérico que haría cualquier IA? 10 = podría estar en su web hoy; 5 = admin genérico con tabla y tarjetas; 3 = prototipo. Sé exigente: Vicente juzga el diseño con ese estándar.
- **Señales de diseño hecho por IA:** recorre la checklist de la sección 1 de `knowledge/diseno/patrones-landing.md` sobre tus capturas. Cuenta las señales (hero / resto) y nómbralas. Una o más en el hero resta al menos 1 punto en el criterio visual o de claridad; más de 2 en el resto, otro punto. Si alguna mejora consiste en reemplazar una señal, usa la tabla de la sección 3.

Esto no suma puntaje aparte: alimenta los criterios A y B con evidencia.

- **Señales de app genérica:** recorre también la checklist de `knowledge/diseno/patrones-app.md` sobre las pantallas del producto. No hay señales "aceptables en este contexto": cuéntalas todas.

### Total
Promedio ponderado de A + B, de 0 a 10, con un decimal. **Topes:** si la calidad visual (D) es menor que 7, el total no puede pasar de 7; si falla la prueba del extraño, el veredicto es "No gana aún". Funcionar y ser seguro no compensa verse genérico o no entenderse.

| Puntaje | Veredicto |
|---|---|
| 8,5 o más | Gana |
| 7 a 8,4 | Podio |
| Menos de 7 | No gana aún |

## 2. Compara con la ronda anterior
Recién ahora lee `.hack/JUDGE.md`: ¿subió o bajó? Revisa la **respuesta del líder** a tu ronda anterior, punto por punto: lo que aceptó, ¿está hecho y funciona? Lo que rechazó, ¿la razón se sostiene viendo el producto? Si una razón no se sostiene, vuelve a ponerlo como primer motivo de "Por qué perderíamos".

## 3. Elige las 3 mejoras
Ordénalas por **impacto en el puntaje ÷ horas de trabajo**, con una excepción: si la calidad visual (D) es menor que 7 o falla la prueba del extraño, la mejora 1 es rediseñar la pantalla principal con el designer, aunque cueste horas. Prefiere quitar o reorganizar antes que agregar un bloque. Cada una con:
- qué cambiar (concreto; si es un rediseño, qué debe entender el usuario y qué sobra, sin dictar el layout);
- qué criterio sube y cuánto (estimado);
- esfuerzo (en horas).

Después de congelar (H+18), solo mejoras de demo y pitch: nada de funciones nuevas.

## 4. Formato en `.hack/JUDGE.md` (lo más nuevo arriba)

```markdown
## HH:MM · ronda N (idea|producto|pitch) · X.X/10 · Gana|Podio|No gana aún
Tendencia: ronda anterior Y.Y → X.X

| criterio | peso | puntaje | evidencia |
|---|---|---|---|
| ... | 30 % | 6 | ... |
| Valor (lente) | 30 % | 5 | ... |

**Por qué perderíamos**
1. ...
2. ...
3. ...

**3 mejoras**
1. <cambio> → <criterio> +N · <esfuerzo> h
2. ...
3. ...

**La pregunta más peligrosa del jurado:** ...
**Ya existe:** <producto similar y en qué se diferencia, o "no encontré nada igual">
**Prueba del extraño:** qué es · para quién · qué hizo · qué hago ahora → pasa | falla
**Calidad visual (D):** N/10 · <comparada con qué referencia>
**Señales de IA:** hero N · resto N · <cuáles>

### Respuesta del líder
<!-- La escribe el líder, no el juez. Una línea por cada punto de "Por qué perderíamos" y cada mejora: -->
<!-- - <punto> → aceptado: tarea <id> | rechazado: <razón concreta> -->
```
