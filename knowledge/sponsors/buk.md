# Buk (sponsor Gold)

Software chileno de RR.HH. y remuneraciones (Chile, Perú, Colombia, México, Brasil): ficha de colaboradores, liquidaciones de sueldo, vacaciones, licencias y ausencias, asistencia, selección, desempeño, beneficios, finiquitos y centralización contable. Tiene una capa propia de IA ("Buk AI", "Agentes Expertos", "Buk Studio"), sin API pública de esa parte.

Verificado el 4-dic-2026 con el Swagger público de la API (`https://demo.buk.cl/api/chile/es/api_docs`, Swagger 2.0, 160 rutas). No se hizo ninguna llamada autenticada (`GET https://demo.buk.cl/api/v1/chile/employees` sin token → `401`).

## Resumen

| Ítem | Valor |
|---|---|
| Docs | UI Swagger: https://demo.buk.cl/apidocs · JSON: `https://demo.buk.cl/api/chile/es/api_docs` (también `/api/{pais}/...`) |
| Base URL | `https://<empresa>.buk.cl/api/v1/chile` (cada cliente tiene su subdominio; el Swagger usa `demo.buk.cl`) |
| Auth | Header **`auth_token: <API key>`** (no es Bearer) |
| Cómo se obtiene la key | Dentro de la plataforma de una empresa cliente: **Configuración → Accesos API**. Requiere ser admin de un tenant Buk |
| Sandbox público | **No existe.** `demo.buk.cl` pide credenciales |
| MCP | No hay (ni oficial ni comunitario encontrado) |
| Asistencia (marcaciones) | API aparte: https://app.swaggerhub.com/apis-docs/BUKASISTENCIA/ApiAsistencia/1.0.0 (headers `x-provider-name` / `x-provider-token` según terceros) [sin verificar] |
| Permisos | Cada endpoint exige permisos de la key (ej. empleados "Lectura"; liquidaciones además "Permitir ver información sensible: Sí") |

**Qué hacer esta noche:** escribir al equipo de Buk (stand o canal del evento) pidiendo un **tenant demo con API key** para el hackathon. Si no llega, trabaja con un **mock generado desde su Swagger** (abajo): el jurado de Buk verá que respetas su contrato real.

## Endpoints más útiles para un agente

| # | Endpoint | Para qué |
|---|---|---|
| 1 | `GET /employees` (filtros `status`, `document_number`, `email`, `company_id`, `page`, `page_size`) y `GET /employees/{id}` | Quién es quién: RUT, nombre, cargo, área, jefatura |
| 2 | `GET /employees/{id}/vacations_available` (acepta RUT como `id`) + `POST /vacations` (`employee_id`, `start_date`, `end_date`, `type`) + `GET /vacations/business_days` | "¿Cuántos días de vacaciones me quedan?" y pedirlas por voz o chat |
| 3 | `GET /payroll_detail/month?date=DD-MM-YYYY` y `GET /employees/{id}/statements/{year}-{month}.pdf` | Liquidaciones: explicar un sueldo líquido, descuentos de AFP/salud, comparar meses |
| 4 | `GET /absences/licence`, `POST /absences/permission`, `GET /attendances/overtime` | Licencias médicas, permisos y horas extra |
| 5 | `GET /holidays`, `GET /employees/{id}/subordinates`, `GET /jobs/events/hires` / `terminations` | Feriados, organigrama, altas y bajas para reportes |

Otros: `/recruiting/applicants` y `/recruiting/applications` (selección), `/talent/evaluation_processes`, `/benefits/benefit_requests`, `/jobs/{id}/termination` (finiquito), `/training/sence_percents` (franquicia SENCE), `/accounting/export`.

## Snippet (Next.js)

`app/api/buk/vacaciones/route.ts`

```ts
const BUK = process.env.BUK_BASE_URL ?? "https://demo.buk.cl/api/v1/chile"; // o tu mock local

export async function GET(req: Request) {
  const rut = new URL(req.url).searchParams.get("rut"); // la API acepta número de documento como id
  if (!rut) return Response.json({ error: "rut requerido" }, { status: 400 });
  const r = await fetch(`${BUK}/employees/${encodeURIComponent(rut)}/vacations_available`, {
    headers: { auth_token: process.env.BUK_API_KEY!, Accept: "application/json" },
    cache: "no-store",
  });
  if (!r.ok) return Response.json({ error: `buk ${r.status}` }, { status: r.status });
  return Response.json(await r.json());
}
```

### Mock desde el Swagger oficial (si no hay key)

```bash
curl -s https://demo.buk.cl/api/chile/es/api_docs -o buk-swagger.json
npx @stoplight/prism-cli mock buk-swagger.json -p 4010   # Prism acepta Swagger 2.0
# BUK_BASE_URL=http://127.0.0.1:4010/api/v1/chile
```

Prism devuelve ejemplos del esquema. Para una demo creíble, reemplaza con 10-20 colaboradores sintéticos (nada de RUT reales).

## Gotchas

- El header es `auth_token`, no `Authorization`.
- Datos de liquidaciones son **sensibles**: en la demo usa datos sintéticos y dilo en el pitch (Ley 21.719 de datos personales).
- Formatos de fecha mezclados: `payroll_detail` y `vacations_available` usan `DD-MM-YYYY`; `POST /vacations` usa `YYYY-MM-DD`.
- Paginación con `page` y `page_size` (por defecto 25 en liquidaciones).
- Archivos (`/employees/{id}/docs/{file_id}`, PDFs de liquidación) responden con redirect: sigue la redirección.

## Ideas de agente con Buk

- **"Mi RR.HH. por voz/WhatsApp"**: el trabajador pregunta "¿cuántos días me quedan?", "¿por qué me descontaron esto?" y pide vacaciones; el agente consulta Buk y crea la solicitud. Con ElevenLabs para turnos de faena o trabajadores sin computador.
- **Explicador de liquidaciones** con leyes y dictámenes de la Dirección del Trabajo (Croma `dt-cl/...`) citados.
- **Agente de cumplimiento laboral**: cruza horas extra y licencias de Buk con dictámenes DT/SUSESO y alerta incumplimientos (40 horas, Ley Karin).
