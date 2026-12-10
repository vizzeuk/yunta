# CENIA (sponsor Silver)

Centro Nacional de Inteligencia Artificial de Chile. Lidera **Latam-GPT** (modelo abierto entrenado con datos latinoamericanos, presentado en febrero de 2026; en octubre de 2026 Microsoft aportó USD 250.000 en créditos de Azure hasta febrero de 2027), publica benchmarks de conocimiento regional y modelos de traducción a lenguas originarias. También hizo **Licitabot** (prototipo con Las Condes y Maipú que redacta bases de compras municipales desde un chat) y **fAIrefighter** (detección temprana de incendios con CONAF).

Verificado el 4-dic-2026 con la API de Hugging Face (`huggingface.co/api/models?author=...`) y los sitios `latamgpt.org` y `cenia.cl`.

## Qué hay para devs

**No hay API hospedada de Latam-GPT.** El modelo está en Hugging Face sin proveedores de inferencia (`inferenceProviderMapping: {}`, `inference: false`). Lo que sí sirve en 24 h son los **datasets y benchmarks** y los traductores.

| Recurso | ID en Hugging Face | Licencia | Uso en el hackathon |
|---|---|---|---|
| Latam-GPT 70B | `latam-gpt/Llama-3.1-70B-LatamGPT-SFT-1.0` | Llama 3.1 Community | Correrlo exige GPUs grandes (≈140 GB en fp16). **No viable para un solo dev en 24 h**, salvo que CENIA ofrezca un endpoint en el evento [sin verificar] |
| Estimador de perplejidad | `latam-gpt/Wayra-Perplexity-Estimator-55M` | Apache-2.0 | Filtro de calidad de texto en español (chico, corre en CPU) |
| **CHOCLO** (benchmark cultural) | `latam-gpt/CHOCLO` | MIT | Evaluar si tu agente "sabe de Chile/LatAm" (100K-1M ejemplos) |
| **Trueque** (benchmark revisado por humanos, beta 0.1) | `latam-gpt/Trueque-Benchmark-beta-0.1` | Apache-2.0 | < 1.000 preguntas: perfecto para un eval rápido en vivo |
| Corpus Latam-GPT 1.0 | `latam-gpt/LatamGPT-Corpus-1.0` (y `-research`) | Gated (`auto`), licencia "other" | RAG o análisis; acepta términos en HF primero |
| QA chilenos/regionales | `latam-gpt/chilean-food-qa`, `latam-gpt/latam-cities-qa`, `latam-gpt/personas` | Sin licencia declarada [sin verificar] | Datos de prueba y personas sintéticas para simular usuarios |
| Traductor español → mapuzugun | `CenIA/nllb-200-3.3B-spa-arn` (también `CenIA/mt5-large-spa-arn`) | **CC-BY-NC-4.0** (no comercial) | Agente público inclusivo; 3,3B corre en una GPU modesta o lento en CPU [sin verificar rendimiento] |
| Traductor español → rapa nui | `CenIA/nllb-200-3.3B-spa-rap`, `CenIA/mt5-large-spa-rap` | [sin verificar] | Ídem |
| Tito | `CenIA/tito-gguf` | Sin licencia declarada | "Un modelo chiquitito" en GGUF (`llama-cli -m tito-q4_0.gguf -cnv`) |

Otros: `https://copuchat.latamgpt.org` (plataforma colaborativa para generar datos; no es una API), GitHub `https://github.com/latam-gpt`, contacto `latam-gpt@cenia.cl`. Índice **ILIA 2026** (Índice Latinoamericano de IA) para datos del pitch.

## Snippet: eval rápido con Trueque (Next.js route)

`app/api/eval/trueque/route.ts`

```ts
// Descarga filas vía el Dataset Viewer de HF (sin auth para datasets públicos)
export async function GET() {
  const url = "https://datasets-server.huggingface.co/rows?dataset=latam-gpt/Trueque-Benchmark-beta-0.1&config=default&split=train&offset=100&length=100"; // máx. 100 por página; Chile está en offset 100-199
  const r = await fetch(url, { next: { revalidate: 3600 } });
  if (!r.ok) return Response.json({ error: `hf ${r.status}` }, { status: r.status });
  const { rows } = await r.json();
  // Columnas verificadas: question, country, reference_answer, topic
  const chile = rows.map((x: any) => x.row).filter((r: any) => r.country === "Chile");
  return Response.json(chile);
}
```

Split único `train`, config `default` (verificado). Para evaluar: pasa `question` a tu agente y usa un LLM como juez contra `reference_answer`. Son 500 preguntas ordenadas por país; **Chile tiene 33** (filas 100-132 aprox.). Filtra por `country` igual por si cambia el orden.

## Cómo encaja

- **Agent infrastructure**: "evals regionales para agentes": un harness que mide a cualquier agente (el tuyo o el de otro equipo) contra Trueque/CHOCLO y publica un score. Es infra, es abierto y habla el idioma de CENIA.
- **Agent-ready government**: un agente de atención ciudadana que también responde en mapuzugun usando el traductor de CENIA (ojo con la licencia no comercial: está bien para un prototipo público).
- **Pitch**: citar Latam-GPT y Licitabot muestra que conoces el ecosistema local de IA. Licitabot es casi el mismo problema que un "agente de compras públicas": diferénciate (ej. tú lees Mercado Público en vivo y él redacta bases).
