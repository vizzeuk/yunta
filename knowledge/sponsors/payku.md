# Payku (sponsor Gold, track propio "por anunciar")

Pasarela de pagos chilena (también Perú y Venezuela): cobros con Webpay, transferencias (Fintoc, Etpay, Floid), Mach, Tenpo, Pago46, Google Pay y Apple Pay; suscripciones, marketplace con split, eventos con reparto, wallet con **payouts a terceros** y conciliación. Registrada en el Banco Central como proveedor de servicios de pago.

Verificado el 4-dic-2026 con la doc completa para IA (`https://docs.payku.com/ai/payku-docs-es.md`, OpenAPI v2.1.01). Se probó sin token: `GET https://des.payku.cl/api/banks?currency=clp` responde **sin auth**; `POST /api/transaction` sin token responde `401 {"type":"Unauthorized","message_error":"error:waiting token public"}`.

## Resumen

| Ítem | Valor |
|---|---|
| Docs | https://docs.payku.com (Chile: `/cl/...`) · Markdown para IA: `https://docs.payku.com/ai/payku-docs-es.md` |
| Base URL | Producción `https://app.payku.cl/api` · **Sandbox `https://des.payku.cl/api`** |
| Auth | `Authorization: Bearer <TOKEN-PÚBLICO>`. TLS 1.3 |
| Firma | Header `Sign` (HMAC-SHA256 con el **token privado**) solo en suscripciones, anulaciones, mall y pagos a terceros |
| Tokens sandbox | Cuenta en el ambiente de desarrollo → `https://des.payku.cl/usuarios/tokenintegracion` (público y privado). Si el registro en `des` no está abierto, pide tokens al equipo de Payku en el evento [sin verificar si el registro es self-service] |
| Postman | `https://docs.payku.com/postman/payku-cl-es.postman_collection.json` + entorno; calculan `Sign` solos |
| SDK | No hay SDK oficial. Comunitarios: `nicotordev/payku-sdk` (TS, paquete `@nicotordev/payku` 1.3.0) y `sebacarrasco93/laravel-payku`. Para 24 h basta `fetch` |
| MCP | No existe (ni oficial ni comunitario en GitHub al 4-dic). **Oportunidad** |
| Comisiones | No publicadas en la web [sin verificar]. En sandbox no importa |

## Sandbox: tarjetas y datos de prueba

| Medio | Número | Resultado |
|---|---|---|
| VISA | 4051 8856 0044 6623, CVV 123, cualquier fecha | Aprobada |
| AMEX | 3700 0000 0002 032, CVV 1234 | Aprobada |
| MASTERCARD | 5186 0595 5959 0568, CVV 123 | **Rechazada** |
| Redcompra | 4051 8842 3993 7763 | Aprobada |
| Redcompra | 5186 0085 4123 3829 | Rechazada |

Autenticación bancaria simulada: RUT **11.111.111-1**, clave **123**. Payouts en desarrollo: montos 1000/2000/3000 se aprueban solos; 1500/2500/3500 se rechazan solos.

## Endpoints más útiles para un agente

| # | Endpoint | Para qué |
|---|---|---|
| 1 | `POST /api/transaction` | Crear orden de pago → devuelve `{status:"pending", id:"trx...", url}`. El agente manda el link por chat, WhatsApp o lo muestra en pantalla |
| 2 | `urlnotify` (tu webhook) + `GET /api/transaction/{id}` | Confirmar el pago. El POST a tu `urlnotify` trae `transaction_id`, `payment_key`, `transaction_key`, `verification_key`, `order`, `status` (`success`/`failed`). Revalida con GET |
| 3 | `GET /api/transaction?date_init=...&date_end=...&success=true&page=1&per_page=100` | Historial para que el agente responda "¿cuánto vendí esta semana?" |
| 4 | `POST /api/wallet/payout` (Sign) | Pagar a terceros (proveedores, trabajadores) desde la wallet: `accountbank_rut`, `accountbank_sbif` (código de banco), `accountbank_type` (1 corriente, 2 vista/RUT, 3 ahorro), `accountbank_num`, `url_notify` |
| 5 | `POST /api/nullification` (Sign) | Anular/reembolsar una transacción |
| Extra | `POST /api/conciliation` (rango ≤ 30 días), `POST /api/sususcription` + `/api/suplan/plans`, `POST /api/event` (reparto por `affiliation`), `POST /api/escrow` (liberar fondos retenidos; cuentas escrow autorizadas), `GET /api/banks?currency=clp`, `GET /api/paymentmethods?currency=clp` | Cobranza recurrente, eventos con split, pagos condicionados |

Campo `payment` de `POST /api/transaction`: `1` Webpay, `4` Etpay, `6` Pago46, `9` Mach, `19` Fintoc, `23` Tenpo, `26` Floid, `31` Google Pay/Apple Pay, `99` todos, `100`/`101`/`102` Webpay en cuotas. Fintoc, Etpay y Floid exigen `additional_parameters.payer_rut`.

## Snippets (Next.js)

`lib/payku.ts`

```ts
import { createHmac } from "node:crypto";

export const PAYKU = process.env.PAYKU_BASE_URL ?? "https://des.payku.cl/api";

export async function payku<T = any>(path: string, init: { method?: string; body?: object; sign?: boolean } = {}) {
  const headers: Record<string, string> = {
    Authorization: `Bearer ${process.env.PAYKU_PUBLIC_TOKEN}`,
    "Content-Type": "application/json",
  };
  if (init.sign && init.body) headers.Sign = paykuSign(`/api${path}`, init.body as Record<string, unknown>);
  const r = await fetch(`${PAYKU}${path}`, {
    method: init.method ?? (init.body ? "POST" : "GET"),
    headers,
    body: init.body ? JSON.stringify(init.body) : undefined,
    cache: "no-store",
  });
  const j = await r.json();
  // Ojo: muchos errores vienen con HTTP 200 y status "failed"
  if (!r.ok || j.status === "failed") throw new Error(`Payku ${r.status}: ${JSON.stringify(j.message_error ?? j)}`);
  return j as T;
}

// Firma verificada contra el ejemplo oficial de la doc (da c9c86202...dd12bb)
export function paykuSign(requestPath: string, data: Record<string, unknown>) {
  const flat = Object.keys(data).sort()
    .filter((k) => data[k] != null && typeof data[k] !== "object") // objetos y arreglos se excluyen
    .map((k) => [k, String(data[k])]);
  const qs = new URLSearchParams(flat).toString();
  return createHmac("sha256", process.env.PAYKU_PRIVATE_TOKEN!)
    .update(`${encodeURIComponent(requestPath)}&${qs}`)
    .digest("hex");
}
```

`app/api/pay/route.ts` (tool que el agente llama para cobrar)

```ts
import { payku } from "@/lib/payku";

export async function POST(req: Request) {
  const { email, amount, subject, orderId } = await req.json();
  const base = process.env.PUBLIC_URL!; // https público (Vercel), Payku no llega a localhost
  const trx = await payku<{ status: string; id: string; url: string }>("/transaction", {
    body: {
      email,
      order: String(orderId).slice(0, 40),
      subject,
      amount: Math.round(amount), // entero en CLP
      currency: "CLP",
      payment: 99,
      urlreturn: `${base}/gracias?order=${orderId}`,
      urlnotify: `${base}/api/pay/notify`,
      additional_parameters: { order_ext: String(orderId) },
    },
  });
  return Response.json({ paymentUrl: trx.url, paykuId: trx.id });
}
```

`app/api/pay/notify/route.ts`

```ts
import { payku } from "@/lib/payku";

export async function POST(req: Request) {
  const raw = await req.text();
  // Formato del POST: JSON según la doc; se acepta también form-urlencoded por si acaso [sin verificar]
  const n = raw.trim().startsWith("{") ? JSON.parse(raw) : Object.fromEntries(new URLSearchParams(raw));
  // No confíes en el body: revalida contra la API
  const trx = await payku(`/transaction/${n.payment_key ?? n.transaction_id}`);
  if (trx.status === "success") {
    // marcar orden pagada, avisar al agente/UI (Supabase Realtime, SSE, etc.)
  }
  return new Response("ok");
}
```

## Posibles temas del track Payku (inferencia)

Contexto: en 2026 Visa amplió "Agentic Ready" en Chile con Transbank, Santander y Visa pilotearon comercio con agentes, y el Chile Fintech Forum habló de "pagos agénticos". El hackathon es de agentes, así que el track casi seguro va por ahí:

1. **Pagos hechos por agentes ("agentic payments")**: un agente que cotiza, cobra y confirma dentro de la conversación (voz o WhatsApp), con límites y aprobación humana.
2. **Infra de pagos para agentes**: un **servidor MCP de Payku** (no existe) con tools `crear_link_pago`, `estado_pago`, `anular`, `payout`, `conciliar`, con topes por monto, idempotencia y log auditable. Calza también en el track "Agent infrastructure".
3. **Cobranza y conciliación para pymes**: agente que revisa transacciones, concilia con depósitos (`/api/conciliation`) y persigue pagos pendientes.
4. **Dispersión / payouts**: pagar a muchos (trabajadores por turno, proveedores, premios) desde la wallet con verificación previa.
5. **Pagos ciudadanos**: permisos de circulación, patentes, multas o derechos municipales cobrados por un agente (cruce con el track de gobierno).

## Gotchas

- **HTTP 200 no es éxito.** Revisa `status` en el JSON (`success`/`failed`/`pending`).
- `urlnotify` y `urlreturn` deben ser públicos. Deploy temprano.
- `amount` entero; `order` máx. 40 caracteres; `expired` debe ser > 5 min en hora de Santiago y exige `urlreturn`.
- `Sign`: path con `encodeURIComponent` (`%2Fapi%2Fwallet%2Fpayout`), parámetros ordenados, objetos fuera. Si falla, compara con la colección de Postman.
- No guardes el token privado en el cliente ni en el repo. Solo en variables de entorno del server.
- Producción requiere cuenta de comercio verificada: en el hackathon trabaja solo en sandbox.
