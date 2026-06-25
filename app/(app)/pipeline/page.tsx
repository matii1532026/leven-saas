import { createClient } from "@/lib/supabase/server";
import { PageHeader } from "@/components/page-header";
import { KanbanBoard } from "@/components/kanban/board";
import { createDeal } from "./actions";

export default async function PipelinePage() {
  const supabase = createClient();
  const [{ data: deals }, { data: leads }, { data: propiedades }] = await Promise.all([
    supabase.from("deals").select("id, titulo, stage, valor, probabilidad, lead_id, propiedad_id").order("created_at", { ascending: false }),
    supabase.from("leads").select("id, nombre"),
    supabase.from("propiedades").select("id, titulo")
  ]);

  return (
    <>
      <PageHeader title="Pipeline" subtitle="Arrastrá las oportunidades para cambiar de etapa" />

      <details className="card p-5 mb-6">
        <summary className="cursor-pointer font-medium text-teal">+ Nueva oportunidad</summary>
        <form action={createDeal} className="grid md:grid-cols-2 gap-4 mt-5">
          <div className="md:col-span-2">
            <label className="label">Título *</label>
            <input name="titulo" required className="input" placeholder="Casa Palermo — Familia López" />
          </div>
          <div>
            <label className="label">Etapa inicial</label>
            <select name="stage" defaultValue="nuevo" className="input">
              <option value="nuevo">Nuevo</option>
              <option value="contactado">Contactado</option>
              <option value="visita">Visita</option>
              <option value="oferta">Oferta</option>
            </select>
          </div>
          <div>
            <label className="label">Valor (USD)</label>
            <input name="valor" type="number" min="0" className="input" />
          </div>
          <div>
            <label className="label">Probabilidad (%)</label>
            <input name="probabilidad" type="number" min="0" max="100" defaultValue={20} className="input" />
          </div>
          <div>
            <label className="label">Lead asociado</label>
            <select name="lead_id" className="input">
              <option value="">—</option>
              {leads?.map((l) => <option key={l.id} value={l.id}>{l.nombre}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Propiedad asociada</label>
            <select name="propiedad_id" className="input">
              <option value="">—</option>
              {propiedades?.map((p) => <option key={p.id} value={p.id}>{p.titulo}</option>)}
            </select>
          </div>
          <div className="md:col-span-2">
            <button className="btn-primary">Guardar oportunidad</button>
          </div>
        </form>
      </details>

      <KanbanBoard initialDeals={(deals ?? []) as any} />
    </>
  );
}
