import { createClient } from "@/lib/supabase/server";
import { PageHeader } from "@/components/page-header";
import { formatPrice } from "@/lib/utils";
import { Bed, Bath, Maximize2, MapPin, Trash2 } from "lucide-react";
import { deletePropiedad } from "./actions";

const estadoColor: Record<string, string> = {
  disponible: "bg-emerald-100 text-emerald-700",
  reservada: "bg-mustard/20 text-mustard-600",
  vendida: "bg-teal/10 text-teal",
  pausada: "bg-cream-300/40 text-teal-700"
};

export default async function PropiedadesPage() {
  const supabase = createClient();
  const { data: props } = await supabase.from("propiedades").select("*").order("created_at", { ascending: false });

  return (
    <>
      <PageHeader
        title="Propiedades"
        subtitle={`${props?.length ?? 0} inmuebles en cartera`}
        action={{ href: "/propiedades/nueva", label: "+ Nueva propiedad" }}
      />

      {!props?.length ? (
        <div className="card p-12 text-center">
          <p className="text-teal-700/70 mb-4">Todavía no cargaste propiedades.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {props.map((p) => (
            <div key={p.id} className="card overflow-hidden group">
              <div className="aspect-[4/3] bg-cream-200 relative overflow-hidden">
                {p.cover_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.cover_url} alt={p.titulo} className="w-full h-full object-cover group-hover:scale-105 transition" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-teal-700/30">Sin imagen</div>
                )}
                <span className={`badge absolute top-3 left-3 ${estadoColor[p.estado] ?? ""}`}>{p.estado}</span>
                <form action={async () => { "use server"; await deletePropiedad(p.id); }} className="absolute top-3 right-3">
                  <button className="bg-white/90 hover:bg-white p-1.5 rounded-lg text-teal-700/60 hover:text-burnt transition">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="font-display text-lg font-semibold text-teal leading-tight">{p.titulo}</h3>
                  <span className="text-xs uppercase tracking-wider text-burnt">{p.operacion}</span>
                </div>
                {(p.ciudad || p.provincia) && (
                  <div className="flex items-center gap-1 text-xs text-teal-700/60 mb-3">
                    <MapPin className="w-3 h-3" /> {[p.ciudad, p.provincia].filter(Boolean).join(", ")}
                  </div>
                )}
                <div className="font-display text-2xl font-semibold text-teal mb-3">
                  {p.precio ? formatPrice(Number(p.precio), p.moneda || "USD") : "Consultar"}
                </div>
                <div className="flex items-center gap-4 text-xs text-teal-700/70 pt-3 border-t border-teal/5">
                  {p.dormitorios != null && <span className="flex items-center gap-1"><Bed className="w-3.5 h-3.5" /> {p.dormitorios}</span>}
                  {p.banos != null && <span className="flex items-center gap-1"><Bath className="w-3.5 h-3.5" /> {p.banos}</span>}
                  {p.superficie_m2 != null && <span className="flex items-center gap-1"><Maximize2 className="w-3.5 h-3.5" /> {p.superficie_m2} m²</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
