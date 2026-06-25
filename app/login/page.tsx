"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Logo } from "@/components/logo";

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) return setError(error.message);
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <main className="min-h-screen grid lg:grid-cols-2 bg-cream-50">
      <div className="hidden lg:flex bg-teal text-cream-50 p-12 flex-col justify-between">
        <Logo variant="light" />
        <div>
          <h2 className="font-display text-4xl font-semibold">
            Tu inmobiliaria, <br />en un solo lugar.
          </h2>
          <p className="mt-4 text-cream-100/80 max-w-md">
            CRM, pipeline y propiedades. Diseñado para que cierres más.
          </p>
        </div>
        <div className="text-xs text-cream-100/60">© {new Date().getFullYear()} Leven</div>
      </div>

      <div className="flex items-center justify-center p-8">
        <form onSubmit={handleSubmit} className="card p-8 w-full max-w-md">
          <h1 className="font-display text-2xl text-teal font-semibold mb-1">Ingresar</h1>
          <p className="text-sm text-teal-700/70 mb-6">Bienvenido de vuelta.</p>

          <label className="label">Email</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input mb-4" />

          <label className="label">Contraseña</label>
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="input mb-4" />

          {error && <div className="text-sm text-burnt mb-3">{error}</div>}

          <button disabled={loading} className="btn-primary w-full">
            {loading ? "Ingresando…" : "Ingresar"}
          </button>

          <p className="text-sm text-center text-teal-700/70 mt-6">
            ¿No tenés cuenta? <Link href="/signup" className="text-burnt font-medium">Crear cuenta</Link>
          </p>
        </form>
      </div>
    </main>
  );
}
