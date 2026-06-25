import { PageHeader } from "@/components/page-header";
import { createLead } from "../actions";
import Link from "next/link";

export default function NuevoLeadPage() {
  return (
    <>
      <PageHeader title="Nuevo lead" subtitle="Cargá los datos del prospecto" />
      <form action={createLead} className="card p-8 max-w-3xl space-y-5">
        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label className="label">Nombre completo *</label>
            <input name="nombre" required className="input" />
          </div>
          <div>
            <label className="label">Origen</label>
            <select name="origen" defaultValue="web" className="input">
              <option value="web">Web</option>
              <option value="referido">Referido</option>
              <option value="portal">Portal inmobiliario</option>
              <option value="redes">Redes sociales</option>
              <option value="llamada">Llamada</option>
              <option value="otro">Otro</option>
            </select>
          </div>
          <div>
            <label className="label">Email</label>
            <input name="email" type="email" className="input" />
          </div>
          <div>
            <label className="label">Teléfono</label>
            <input name="telefono" className="input" />
          </div>
          <div>
            <label className="label">Interés (ej: 2 amb Palermo)</label>
            <input name="interes" className="input" />
          </div>
          <div>
            <label className="label">Presupuesto (USD)</label>
            <input name="presupuesto" type="number" min="0" className="input" />
          </div>
        </div>
        <div>
          <label className="label">Notas</label>
          <textarea name="notas" rows={4} className="input" />
        </div>
        <div className="flex gap-3">
          <button type="submit" className="btn-primary">Guardar lead</button>
          <Link href="/leads" className="btn-secondary">Cancelar</Link>
        </div>
      </form>
    </>
  );
}
