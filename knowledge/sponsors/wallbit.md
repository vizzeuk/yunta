# Wallbit (sponsor Silver)

Neobanco argentino (unos 100.000 clientes en LatAm): cuenta bancaria en EE. UU. en dólares, tarjeta Visa, inversión en acciones, ETFs y bonos, y rieles de moneda local y cripto (USDT/USDC). Se presenta como "el primer neobanco con API pública" y la empuja como **"Wallbit for Agents"**.

Verificado el 4-dic-2026 con `https://developer.wallbit.io/docs/llms.txt`. Las páginas de detalle están detrás de Cloudflare y no se pudieron leer; los paths y el cuerpo de trades se confirmaron leyendo clientes comunitarios en GitHub (`lucaspiritogit/wallbit-cli`, `MatiasBlanc/wallbit`). `GET https://api.wallbit.io/api/public/v1/assets/AAPL` sin key → `401`.

## Resumen

| Ítem | Valor |
|---|---|
| Docs | https://developer.wallbit.io/docs · OpenAPI `https://developer.wallbit.io/docs/api-reference/openapi.json` · guías para Claude Code, Cursor, v0 y Windsurf |
| Base URL | `https://api.wallbit.io/api/public/v1` |
| Auth | Header `X-API-Key: <key>`. Scopes `read` y `trade` |
| Cómo se obtiene la key | App/dashboard de Wallbit → Settings → API Keys. **Requiere cuenta Wallbit verificada (KYC)** |
| Sandbox | **No hay.** Las operaciones mueven dinero real |
| Disponibilidad en Chile | No confirmada: la prensa habla de Argentina, Colombia y México; dicen operar en 16 países [sin verificar Chile] |
| Rate limit | Existe (429 con `retry_after`); cifras [sin verificar] |
| Skills | Hay "wallbit-skills" listadas en Smithery [sin verificar contenido] |

**Recomendación:** no lo pongas en el camino crítico. La verificación KYC puede tardar días y no hay sandbox. Úsalo solo si ya tienes cuenta, con scope `read` y compras simuladas.

## Endpoints

| Método y path | Para qué |
|---|---|
| `GET /balance/checking` | Saldos de la cuenta corriente por moneda |
| `GET /balance/stocks` | Posiciones de inversión |
| `GET /transactions?page=&limit=&status=&type=&currency=` | Historial con filtros |
| `GET /rates?source_currency=USD&dest_currency=...` | Tipo de cambio guardado (scope `read`) |
| `GET /assets?page=&limit=&search=&category=` y `GET /assets/{symbol}` | Catálogo de acciones/ETFs con precio y sector |
| `POST /trades` | Compra/venta: `{ symbol, direction, currency: "USD", order_type, amount o shares }`; `direction` = `BUY` o `SELL`, `order_type` = `MARKET` o `LIMIT` (scope `trade`) |
| Otros | `GET /fees`, `GET /account-details` (ACH/wire según país), `GET /wallets` (direcciones cripto), operación interna checking↔inversión, `GET /cards` y cambio de estado de tarjeta (`ACTIVE`/`SUSPENDED`), revocar la propia key |

## Snippet (Next.js)

`app/api/wallbit/saldo/route.ts`

```ts
export async function GET() {
  const r = await fetch("https://api.wallbit.io/api/public/v1/balance/checking", {
    headers: { "X-API-Key": process.env.WALLBIT_API_KEY! },
    cache: "no-store",
  });
  if (r.status === 429) return Response.json({ error: "rate_limited", retryAfter: r.headers.get("Retry-After") }, { status: 429 });
  if (!r.ok) return Response.json({ error: `wallbit ${r.status}` }, { status: r.status });
  const { data } = await r.json();
  return Response.json({ saldos: data });
}
```

## Gotchas

- Una key con scope `trade` ejecuta órdenes reales. Para la demo: solo `read`, y la compra como **propuesta que el humano confirma** (simulada).
- No muestres saldos reales en pantalla durante el pitch.
- Respuestas con `data` y paginación (`pages`, `currentPage`, `count`) según clientes comunitarios [sin verificar en la doc].

## Ideas de agente con Wallbit

- **Freelancer chileno que cobra en dólares**: agente que lee ingresos USD (Wallbit), convierte a CLP/UF con mindicador y calcula la boleta de honorarios y la retención del SII. Útil, pero la parte Wallbit depende de que tengas cuenta.
- **Guardrails para agentes financieros** (track Agent infrastructure): capa de políticas que intercepta `POST /trades` (topes, listas permitidas, confirmación humana por voz) y que podría servir para Wallbit y Payku por igual.
