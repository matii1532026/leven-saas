import { createClient } from "@/lib/supabase/server";
import { PageHeader } from "@/components/page-header";
import { Users, KanbanSquare, Building2, TrendingUp } from "lucide-react";
import Link from "next/link";

export default async function DashboardPage() {
  const supabase = createClient();
  const [{ count: leadsCount }, { count: propsCount }, { data: deals }] = await Promise.all([
    supabase.from("leads").select("*", { count: "exact", head: true }),
    supabase.from("propiedades").select("*", { count: "exact", head: true }),
    supabase.from("deals").select("stage, valor")
  ]);

  const dealsArr = deals ?? [];
  const pipelineValue = dealsArr
    .filter((d) => !["cerrado", "perdido"].includes(d.stage))
    .reduce((s, d) => s + Number(d.valor ?? 0), 0);
  const closed = dealsArr.filter((d) => d.stage === "cerrado").length;

  const stats = [
    { label: "Leads totales", value: leadsCount ?? 0, icon: Users, href: "/leads" },
    { label: "Propiedades", value: propsCount ?? 0, icon: Building2, href: "/propiedades" },
    { label: "Oportunidades activas", value: dealsArr.length - closed, icon: KanbanSquare, href: "/pipeline" },
    { label: "Pipeline (USD)", value: pipelineValue.toLocaleString("es-AR"), icon: TrendingUp, href: "/pipeline" }
  ];

  return (
    <>
      <PageHeader title="Inicio" subtitle="Resumen de tu operación" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="card p-5 hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-teal-700/70">{s.label}</span>
              <s.icon className="w-4 h-4 text-mustard" />
            </div>
            <div className="font-display text-3xl font-semibold text-teal">{s.value}</div>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="font-display text-lg font-semibold text-teal mb-2">Bienvenido a Leven</h3>
          <p className="text-sm text-teal-700/70 mb-4">
            Empezá cargando tus primeros leads y propiedades. El pipeline se actualiza automáticamente.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/leads/nuevo" className="btn-primary text-sm py-2 px-4">+ Nuevo lead</Link>
            <Link href="/propiedades/nueva" className="btn-secondary text-sm py-2 px-4">+ Nueva propiedad</Link>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="font-display text-lg font-semibold text-teal mb-4">Distribución del pipeline</h3>
          <div className="space-y-2">
            {["nuevo","contactado","visita","oferta","cerrado","perdido"].map((stage) => {
              const c = dealsArr.filter((d) => d.stage === stage).length;
              const max = Math.max(1, ...["nuevo","contactado","visita","oferta","cerrado","perdido"].map(s => dealsArr.filter(d => d.stage === s).length));
              return (
                <div key={stage}>
                  <div className="flex justify-between text-xs text-teal-700 mb-1">
                    <span className="capitalize">{stage}</span><span>{c}</span>
                  </div>
                  <div className="h-2 bg-cream-100 rounded-full overflow-hidden">
                    <div className="h-full bg-mustard" style={{ width: `${(c / max) * 100}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
