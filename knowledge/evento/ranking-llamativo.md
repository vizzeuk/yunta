# Problemas llamativos con plata detrás · ranking consolidado (7-dic-2026)

Para el **Supabase Builder Day Santiago** (jueves 10-dic, 90 min, solo, sin tema).
Consolida 4 informes: `01-que-gana.md` (48 proyectos ganadores y sus patrones), `02-dolores-de-la-sala.md` (22 dolores del público que vota), `03-tendencias-ia-con-plata.md` (24 problemas que la IA resuelve de forma espectacular y que ya hacen plata) y `04-reranking-110.md` (los 110 problemas de la investigación anterior, reordenados con esta lente).
Solo problemas, no productos cerrados.

## 0. Cómo se gana el Builder Day (lo que cambia todo)
| Regla | Qué implica |
|---|---|
| **Se vota desde el minuto 1**; los votos están ocultos hasta el 60 y después el ranking es visible | **Publicar el link vivo temprano** (antes del minuto 30) y conseguir votos mientras construyes |
| **Los 3 más votados hacen demo en el escenario y un jurado elige al ganador de la ciudad** | Hay que pasar dos filtros: el público (llamativo) y un jurado local (que funcione y sorprenda) |
| **El equipo de Supabase elige a los ganadores globales** entre los 42 finalistas | Supabase tiene que lucir, y el repo y la app se revisan |
| Repo **nuevo y público**, **commits durante la sesión**, app en vivo, enviar antes del minuto 90 | Nada de código previo; commitear seguido |
| Supabase premia **lo entretenido ("FUN" es criterio formal)**; el negocio nunca aparece como criterio | El modelo económico es tu respaldo para el jurado y para después, **no lo que gana votos** |

**Patrones que ganan hoy** (en orden): transformación con IA de algo tuyo · dolor cotidiano resuelto en un gesto · juego · **la sala participa desde el celular** (multijugador y tiempo real) · el cuerpo como input · nostalgia o cultura local. **Los ganadores recientes combinan 2 o 3.**
**Errores que pierden votos:** link tarde, nombre genérico, abrir con "el mercado es de US$…", depender de la red de la sala, fachada sin backend, esconder Supabase, pedir registro antes de dar valor.
**La pieza de Supabase más vista en los ganadores:** Realtime; después pgvector + Edge Functions y Auth anónima + Storage.

## 1. Cómo se puntúa
Llamativo × Demo en 90 min × Supabase a la vista × Plata, cada uno de 1 a 5 (máximo 625). Cuando un problema aparece en varios informes, se toma el puntaje más conservador y se suma la convergencia como señal.

## 2. Ranking
| # | Problema | Por qué es llamativo | Momento de demo posible | Plata detrás | Puntaje | Aparece en |
|---|---|---|---|---|---|---|
| 1 | **Estafas por WhatsApp, SMS y llamadas, y el reclamo que el banco rechaza** | A casi toda la sala le ha llegado uno esta semana; rabia y risa | La sala reenvía el último mensaje sospechoso que recibió y aparece clasificado en un muro en vivo | US$98 M en fraudes bancarios en un semestre; 93 % de los reclamos rechazados por los bancos; Ley 20.009 obliga a restituir; Truecaller tiene >4 M de suscriptores pagados | **400-500** | 02, 03, 04 y la investigación anterior (#2) |
| 2 | **Clientes que no le pagan al freelancer** | Muchos en la sala son independientes; rabia compartida | El freelancer muestra la boleta impaga y sale el cobro escalonado listo para enviar | 95 % de las pymes ha tenido clientes morosos; 8 de cada 10 dicen que la ley de 30 días no se cumple; el freelancer queda fuera de Xepelin o CobranzaOnline | **320-400** | 02, 04 |
| 3 | **Negocios que no contestan el teléfono ni el WhatsApp** | Todos han esperado que la pyme responda | La sala entera le escribe al "negocio" a la vez y el panel se llena en vivo | Beside levantó US$32 M, Newo US$25 M, Vambe US$14 M; la micro chilena sin solución barata | **400** | 03 |
| 4 | **Deudores del CAE** | Es la generación que vota; hay fecha límite | Ingresas tu situación y ves en vivo cuánto pagarías con cada opción de la Tesorería | 550 mil morosos y $4 billones adeudados; **las facilidades de pago cierran en enero de 2027** (verificado) | **400** | 04 |
| 5 | **Horas médicas perdidas por inasistencia** | Todos esperaron meses una hora | La sala es la lista de espera: alguien cancela y el primero que confirma desde su celular se queda la hora | $15-19 mil M al año solo en especialidades públicas; un piloto con WhatsApp e IA bajó la inasistencia de 14,7 % a 9,7 % | **400** | 04, investigación anterior (#5) |
| 6 | **Comisiones de delivery (18-35 % del pedido)** | Todos piden delivery y sienten el recargo | La sala pide al local directo con un QR y la pantalla de la cocina se llena en vivo | Comisiones de 18-35 % sobre cada pedido del restaurante | **400** | 04 |
| 7 | **Matchmaking en un evento** (con quién hablar) | Meta: es la propia sala | Cada uno escribe qué busca y aparecen sus 3 mejores conexiones en vivo | Apps que cobran por resultado: Sitch US$90 por 3 matches, Amata ~US$16 por cita | **375** | 03 |
| 8 | **Licencia médica rechazada** | Muchos la vivieron; el 73 % gana al apelar | Foto de la resolución → recurso de reposición listo para firmar | 318.582 rechazos en isapres en 2024; Claimable cobra US$39,95 por apelación en EE.UU. | **320** | 03, 04 y la investigación anterior (#1, el dolor más grande por plata) |
| 9 | **Garantía de arriendo que no vuelve** | La mayoría arrienda; rabia | Acta de entrega con fotos y firma de las dos partes en vivo | Mediana de arriendo de $340 mil en juego; reclamos repetidos contra corredoras [sin cifra agregada] | **200-320** | 02, 04 |
| 10 | **Suscripciones y cobros después de cancelar** | Todos tienen una suscripción olvidada | Subes tu cartola o boleta y aparecen todas tus suscripciones con lo que pagas al año | 65.359 reclamos contra telecom en un semestre; >4.000 ante Subtel por suscripciones fantasma; Rocket Money no opera en Chile | **300-320** | 02, 03, 04 |
| 11 | **Ghosting de reclutadores** | Desempleo de 9,6 %; muchos buscan pega | Índice en vivo de qué empresas responden, alimentado por la sala | 61 % de los postulantes fue ghosteado (Greenhouse 2024) | **300** | 02 |
| 12 | **Cuánto cobrar por un proyecto** | Todo freelancer lo duda | La sala ingresa su tarifa por hora y ve la distribución en vivo; sale una cotización con la mediana | Precios bajos son plata que se pierde [sin cifra chilena] | **300** | 02 |
| 13 | **No-shows de independientes con agenda** | Peluquería, kinesiología, tutorías | Un abono de reserva en un clic, con la agenda llenándose en vivo | 15-35 % de no-shows en belleza y bienestar (dato de proveedores) | **300** | 04 |
| 14 | **Reuniones que podrían haber sido un correo** | Risa garantizada en una sala de devs | Un taxímetro en pesos de lo que cuesta la reunión mientras habla el presentador | B2B: horas perdidas por reunión [sin cifra chilena] | **240** | 02 |
| 15 | **Dividir cuentas del carrete** | La mejor participación de la sala | Foto de la boleta y cada uno marca lo suyo desde el celular | Mercado ocupado (Splitwise, Tricount) | **200** | 02 |

## 3. Lo que muestra el consolidado
1. **Hay dos problemas que ganan con todas las lentes:** las **estafas y el reclamo que el banco rechaza** (llamativo, la sala lo vive, plata grande y casi sin solución) y las **licencias médicas rechazadas** (el dolor más grande por plata y muy llamativo para quien lo vivió). Son los únicos que aparecen en las dos investigaciones y en 3 o más informes.
2. **Lo que gana votos no es lo que gana plata:** en el Builder Day pesan la diversión, la sala participando y Supabase a la vista. La plata es el respaldo para el jurado local y para lo que venga después. Por eso los mejores candidatos son los que tienen **ambas cosas**: un dolor real y una forma divertida de mostrarlo.
3. **La forma pesa tanto como el problema.** Cualquier problema del Top 10 sube si se muestra con los patrones ganadores: la sala participa desde el celular, Realtime visible, una transformación con IA de algo propio ("pega tu mensaje / sube tu foto y mira lo que sale") y una referencia chilena.
4. **Lo que baja con esta lente:** pérdidas eléctricas, permisología, agua no facturada, cartera de salud en Colombia y el back-office de pymes. Tienen mucha plata, pero la sala no los siente y se muestran con un tablero.
5. **Riesgos a evitar:** la voz en tiempo real impresiona pero es lo que más fácil falla en 90 minutos con la red de la sala; foto → calorías y dividir cuentas están saturados ("eso ya existe"); practicar entrevistas por voz se cruza con Frank.

## 4. Datos a verificar antes del pitch
- Fraudes: La Tercera habla de récord en 12 años y el Banco Central de una caída de 65 %; se contradicen.
- Total de reclamos al SERNAC en 2025 (655 mil sin confirmar).
- Plazo legal para devolver la garantía de arriendo (la Ley 21.461 no lo fija; los 60 días vienen de una nota de prensa).
- Ingresos de Rocket Money, Final Round, Cal AI y la falta de competidores en Chile.
- Cómo ve el votante la página de la ciudad y la rúbrica del jurado local.
