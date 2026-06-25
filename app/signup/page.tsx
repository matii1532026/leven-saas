"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Logo } from "@/components/logo";

export default function SignupPage() {
  const router = useRouter();
  const supabase = createClient();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName }, emailRedirectTo: `${location.origin}/auth/callback` }
    });
    setLoading(false);
    if (error) return setError(error.message);
    setOk(true);
    setTimeout(() => router.push("/dashboard"), 800);
  }

  return (
    <main className="min-h-screen grid lg:grid-cols-2 bg-cream-50">
      <div className="hidden lg:flex bg-teal text-cream-50 p-12 flex-col justify-between">
        <Logo variant="light" />
        <div>
          <h2 className="font-display text-4xl font-semibold">Negocios inmobiliarios.</h2>
        </div>
        <div className="text-xs text-cream-100/60">© {new Date().getFullYear()} Leven</div>
      </div>

      <div className="flex items-center justify-center p-8">
        <form onSubmit={handleSubmit} className="card p-8 w-full max-w-md">
          <h1 className="font-display text-2xl text-teal font-semibold mb-1">Crear cuenta</h1>
          <p className="text-sm text-teal-700/70 mb-6">Ingresá tus datos para empezar.</p>

          <label className="label">Nombre completo</label>
          <input required value={fullName} onChange={(e) => setFullName(e.target.value)} className="input mb-4" />

          <label className="label">Email</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input mb-4" />

          <label className="label">Contraseña</label>
          <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="input mb-4" />

          {error && <div className="text-sm text-burnt mb-3">{error}</div>}
          {ok && <div className="text-sm text-teal-600 mb-3">¡Cuenta creada! Redirigiendo…</div>}

          <button disabled={loading} className="btn-primary w-full">
            {loading ? "Creando…" : "Crear cuenta"}
          </button>

          <p className="text-sm text-center text-teal-700/70 mt-6">
            ¿Ya tenés cuenta? <Link href="/login" className="text-burnt font-medium">Ingresar</Link>
          </p>
        </form>
      </div>
    </main>
  );
}
