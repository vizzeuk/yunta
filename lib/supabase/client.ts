import { createBrowserClient } from "@supabase/ssr";

// Cliente del navegador (publishable key, pública). Las reglas viven en Postgres (RLS).
let cliente: ReturnType<typeof createBrowserClient> | null = null;

export function createClient() {
  if (!cliente) {
    cliente = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    );
  }
  return cliente;
}
