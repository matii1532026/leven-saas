import { createClient } from "@/lib/supabase/server";
import { PageHeader } from "@/components/page-header";
import Link from "next/link";
import { Mail, Phone, Trash2 } from "lucide-react";
import { deleteLead } from "./actions";
import { formatPrice } from "@/lib/utils";

const originColor: Record<string, string> = {
  web: "bg-teal/10 text-teal",
  referido: "bg-mustard/15 text-mustard-600",
  portal: "bg-burnt/10 text-burnt",
  redes: "bg-teal/10 text-teal",
  llamada: "bg-cream-300/40 text-teal-700",
  otro: "bg-cream-300/40 text-teal-700"
};

export default async function LeadsPage() {
  const supabase = createClient();
  const { data: leads } = await supabase.from("leads").select("*").order("created_at", { ascending: false });

  return (
    <>
      <PageHeader
        title="Leads"
        subtitle={`${leads?.length ?? 0} prospectos en tu base`}
        action={{ href: "/leads/nuevo", label: "+ Nuevo lead" }}
      />

      {!leads?.length ? (
        <div className="card p-12 text-center">
          <p className="text-teal-700/70 mb-4">Todavía no cargaste leads.</p>
          <Link href="/leads/nuevo" className="btn-primary inline-flex">+ Crear el primero</Link>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-cream-100 text-teal-700">
              <tr>
                <th className="text-left px-5 py-3 font-medium">Nombre</th>
                <th className="text-left px-5 py-3 font-medium">Contacto</th>
                <th className="text-left px-5 py-3 font-medium">Origen</th>
                <th className="text-left px-5 py-3 font-medium">Interés</th>
                <th className="text-right px-5 py-3 font-medium">Presupuesto</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {leads.map((l) => (
                <tr key={l.id} className="border-t border-teal/5 hover:bg-cream-50">
                  <td className="px-5 py-4 font-medium text-teal">{l.nombre}</td>
                  <td className="px-5 py-4 text-teal-700/80">
                    <div className="flex flex-col gap-0.5">
                      {l.email && <span className="flex items-center gap-1.5 text-xs"><Mail className="w-3 h-3" /> {l.email}</span>}
                      {l.telefono && <span className="flex items-center gap-1.5 text-xs"><Phone className="w-3 h-3" /> {l.telefono}</span>}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`badge ${originColor[l.origen] ?? "bg-cream-300/40"}`}>{l.origen}</span>
                  </td>
                  <td className="px-5 py-4 text-teal-700/80">{l.interes || "—"}</td>
                  <td className="px-5 py-4 text-right text-teal-700">{l.presupuesto ? formatPrice(Number(l.presupuesto)) : "—"}</td>
                  <td className="px-5 py-4 text-right">
                    <form action={async () => { "use server"; await deleteLead(l.id); }}>
                      <button className="text-teal-700/50 hover:text-burnt p-1.5"><Trash2 className="w-4 h-4" /></button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
