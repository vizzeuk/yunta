# libraries.dev

Kit de efectos de UI **para interfaces de agentes de IA**, de Jakub Antalik (con Alexandr Brinza en Orbs). Cada librería es un paquete npm independiente, sin dependencias, con versiones para React, SwiftUI y a veces React Native. En cada página hay "Copy prompt" (un prompt con instalación, uso y props para pegarle a Claude Code) y "Tune in Studio" (Pro). Además ofrece modelos on-device (Magnetic UI, Voice position, Mood recognition).

Verificado el 30-nov-2026 con libraries.dev (inicio, cada página de librería, `/pro.html`, `/accessibility.html`) y npm. No es un directorio de librerías de terceros.

## Resumen

| Ítem | Valor |
|---|---|
| Sitio / repo | https://libraries.dev · https://github.com/Jakubantalik/Libraries.dev |
| Licencia | Paquetes npm **MIT y gratis** (todos los listados abajo, verificado en npm) |
| Pro | **USD 9/mes** (anual con 2 meses gratis o pago único "Lifetime"; precios de esos dos [sin verificar]). Desbloquea el Studio (personalización profunda con un agente, 300 créditos/mes), presets y variantes Pro, skill Pro para el agente y licencia comercial de los modelos. Business USD 29/mes |
| Instalación | `npm install <paquete>` (con pnpm: `pnpm add <paquete>`) |
| Compatibilidad | `react` >= 18 (sirve React 19). **Sin Tailwind** (estilos propios). **Los paquetes no traen `"use client"`**: en Next App Router importarlos desde un archivo con `"use client"` |
| Dependencias | Ninguna, salvo `img-fx`, que necesita `three`. `voice-ring` usa canvas 2D + un pase WebGL; `distortion-waves` usa WebGL2 |
| Accesibilidad | Todas respetan `prefers-reduced-motion` (la animación se apaga o pasa a cambio instantáneo); capas decorativas con `aria-hidden` |
| Riesgo de abuso | Alto en `border-beam`, `distortion-waves`, `metal-fx`, `voice-glow`; medio en orbes y anillo de voz |

## Librerías

| Librería | Paquete npm (versión) | Qué hace | Plataformas | Valor para una demo de agentes |
|---|---|---|---|---|
| Thinking orbs | `thinking-orbs` (0.3.2) | Orbe de "pensando" con 9 estados animados (`state="searching"`…) | React, SwiftUI, RN (RN fuera de npm) | **Alto**: indicador del estado del agente |
| Voice ring | `voice-ring` (0.2.0) | Anillo de luz que se deforma con la voz. Estados `idle`, `listening`, `speaking`, `processing`; variante `type="mono"` (tubos grises) | React, SwiftUI | **Alto** para un agente de voz (ElevenLabs): `level={() => player.level}` lo mueve con el audio del agente |
| Voice (Voice Glow) | `voice-glow` (0.5.0) | Brillo de colores que sube desde el borde inferior del input mientras hablas | React, SwiftUI | Medio. En SwiftUI, emoción y transcripción en vivo son Pro |
| Bot avatars | `bot-avatars` (0.2.2) | 18 avatares 3D "de peluche" con cara viva; estados `default`/`working`. Canvas 2D, sin WebGL | React, SwiftUI, RN | Medio-alto: dar identidad a cada agente o subagente |
| Border beam | `border-beam` (1.4.1) | Brillo arcoíris que recorre el borde de una tarjeta, botón o input | React, SwiftUI, RN | Bajo-medio: solo en el elemento activo |
| Distortion waves | `distortion-waves` (0.1.0) | Ola de color que lleva de una pantalla a la siguiente (ej.: confirmar pago → recibo). Tipos vertical, horizontal y center | React, SwiftUI | Medio: un único momento (confirmación final) |
| Gooey | `liquid-gooey` (0.2.2) | Piezas que se funden como líquido (menús que se abren) | React | Bajo |
| Metal | `metal-fx` (2.0.11) | Metal líquido en botones, textos y badges (sobre Paper Shaders) | React, SwiftUI | Bajo |
| Image | `img-fx` (0.5.1) + `three` | Loader de generación de imagen con shader de mosaico | React | Solo si el producto genera imágenes |
| Magnetic UI / Voice position / Mood recognition | modelos (`.mfxl` / JSON) | Entrada: imán vía magnetómetro (iOS/Android), posición de la voz (iPhone), ánimo del usuario desde el puntero (React) | Variable | Fuera de alcance para la demo. Licencia del modelo: gratis solo uso personal/no comercial |

## Instalación y uso

```bash
pnpm add thinking-orbs voice-ring bot-avatars
```

```tsx
"use client";
import { ThinkingOrb } from "thinking-orbs";
import { VoiceRing } from "voice-ring";
import { BotAvatar } from "bot-avatars";

<ThinkingOrb state="searching" size={64} />
<VoiceRing size={240} state="speaking" level={() => player.level} />
<BotAvatar type="clover" state={busy ? "working" : "default"} />
```

`voice-ring` y `voice-glow` traen `useMicrophone()` para el micrófono del usuario; para la voz del agente se pasa `level` (0 a 1, se lee en cada frame) desde el reproductor de audio.

## Cómo usarlo bien / riesgo de abuso

- Profesional: un solo protagonista por pantalla. Ejemplo en un agente de voz: `voice-ring` al centro cuando habla y escucha, `thinking-orbs` pequeño en la traza mientras procesa, `bot-avatars` en la lista de subagentes. `distortion-waves` solo en la confirmación final.
- Genérico: `border-beam` en todas las tarjetas, `metal-fx` en todos los botones, ola de colores en cada navegación.
- Los colores por defecto (arcoíris) chocan con paletas sobrias: revisar si las props permiten ajustarlos; varias variantes de color son Pro [sin verificar cuáles].

## Opinión de Vicente

Pendiente.
