# React Bits

Colección enorme (unos 220 componentes) de animaciones de texto, fondos WebGL, componentes interactivos y micro-interacciones. Cada componente existe en 4 variantes: `JS-CSS`, `JS-TW`, `TS-CSS`, `TS-TW`. Para nuestro stack: siempre `TS-TW`.

Verificado el 30-nov-2026 con reactbits.dev, pro.reactbits.dev, el repo `DavidHDev/react-bits` (LICENSE.md y `public/r/registry.json`).

## Resumen

| Ítem | Valor |
|---|---|
| Sitio / repo | https://reactbits.dev · https://github.com/DavidHDev/react-bits |
| Licencia | **MIT + Commons Clause**: gratis para usar en cualquier app, incluso comercial; prohibido vender o redistribuir los componentes mismos |
| Pro | https://pro.reactbits.dev: Starter **USD 129**, Pro **USD 249** (bloques + "Agent Kit"), Ultimate **USD 349** (plantillas Next.js). Pago único |
| Instalación | Registro shadcn `@react-bits/<Nombre>-TS-TW`, o copiar a mano desde la pestaña Code |
| Compatibilidad | El sitio usa Tailwind ^4 y React ^19; las variantes `-TW` funcionan con v4. Los componentes traen `"use client"`. Next 16 [sin verificar explícito] |
| Dependencias (variantes TS-TW) | 28 usan `motion`, 18 usan `gsap`, 10 usan `ogl`, 6 usan `three`, 28 usan íconos `@hugeicons/react` + `@hugeicons/core-free-icons`. Muchos fondos son WebGL sin dependencias |
| Riesgo de abuso | Alto en fondos y cursores; bajo en "Micro" |

## Instalación

```bash
pnpm dlx shadcn@latest add @react-bits/Counter-TS-TW
pnpm dlx shadcn@latest add @react-bits/AnimatedList-TS-TW @react-bits/Stepper-TS-TW
```

Ojo: el nombre va en PascalCase con sufijo (`SplitText-TS-TW`), no en kebab-case.

## Componentes útiles para una demo de agentes

| Componente | Nombre de registro | Para qué | Deps |
|---|---|---|---|
| Animated List | `AnimatedList-TS-TW` | Eventos o resultados que entran en lista | íconos hugeicons |
| Stepper | `Stepper-TS-TW` | Flujo de pasos (onboarding, trámite) | íconos hugeicons |
| Counter | `Counter-TS-TW` | Número tipo odómetro | ninguna |
| Count Up | `CountUp-TS-TW` | KPI que sube | `motion` |
| Text Type | `TextType-TS-TW` | Texto que se escribe con cursor | `gsap` |
| Decrypted Text | `DecryptedText-TS-TW` | Dato que se "descifra" | `motion` |
| Thought Line | `ThoughtLine-TS-TW` | Línea de "pensando" del agente (sección Micro) | `motion`, hugeicons |
| Status Mark | `StatusMark-TS-TW` | Marca de estado ok/error animada | `motion` |
| Lattice Loader | `LatticeLoader-TS-TW` | Loader | ninguna |
| Slide Commit | `SlideCommit-TS-TW` | Deslizar para confirmar una acción del agente | `motion`, hugeicons |
| Hold Button | `HoldButton-TS-TW` | Mantener presionado para confirmar | ninguna |
| Swipe Toast | `SwipeToast-TS-TW` | Toast descartable | `motion`, hugeicons |
| Prompt Bar / Voice Pill | `PromptBar-TS-TW`, `VoicePill-TS-TW` | Input de prompt, píldora de voz | `motion`, hugeicons |

Categorías del repo: `TextAnimations`, `Animations`, `Components`, `Backgrounds`, `Micro`. La sección **Micro** es la más útil para producto.

## Cómo usarlo bien / riesgo de abuso

Alto riesgo de abuso: fondos (`Aurora`, `Galaxy`, `Hyperspeed`, `LiquidEther`, `Plasma`, `Iridescence`, `Beams`, `LightRays`, `Orb`, `PrismaticBurst`, `Particles`, `Silk`), cursores (`SplashCursor`, `BlobCursor`, `GhostCursor`, `ClickSpark`), bordes (`ElectricBorder`, `StarBorder`, `BorderGlow`) y texto (`GradientText`, `GlitchText`, `LetterGlitch`, `ShinyText`).

- Profesional: un fondo como `Silk`, `Threads` o `DotGrid` en el hero, recoloreado con la paleta y con opacidad baja; cargarlo con `next/dynamic` y `ssr: false` (desde un componente cliente). Micro-interacciones en las acciones importantes.
- Genérico: `SplashCursor` en una app seria, `Hyperspeed` detrás de un formulario, `GradientText` en todos los títulos.
- Rendimiento: los fondos WebGL corren todo el tiempo. Uno por pantalla y con fallback estático si `prefers-reduced-motion`.
- Mezclar `gsap` y `motion` en el mismo proyecto funciona, pero suma peso: preferir los componentes que usan `motion`.

## Opinión de Vicente

Pendiente.
