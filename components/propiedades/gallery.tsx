"use client";

import { useState } from "react";
import { Star, Trash2, ChevronLeft, ChevronRight, X, ImagePlus } from "lucide-react";
import { deleteFoto, setCover, uploadFotos } from "@/app/(app)/propiedades/actions";

export type Foto = {
  id: string;
  url: string;
  alt: string | null;
  es_portada: boolean;
  posicion: number;
};

export function Gallery({ propiedadId, fotos }: { propiedadId: string; fotos: Foto[] }) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [pending, setPending] = useState(false);

  const portada =
    fotos.find((f) => f.es_portada) ?? fotos.slice().sort((a, b) => a.posicion - b.posicion)[0];
  const otras = fotos.filter((f) => f.id !== portada?.id);

  const total = fotos.length;
  const current = lightbox != null ? fotos[lightbox] : null;
  const move = (delta: number) => {
    if (lightbox == null) return;
    const next = (lightbox + delta + total) % total;
    setLightbox(next);
  };

  async function onUpload(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files?.length) return;
    const fd = new FormData();
    Array.from(e.target.files).forEach((f) => fd.append("fotos", f));
    setPending(true);
    try {
      await uploadFotos(propiedadId, fd);
    } finally {
      setPending(false);
      e.target.value = "";
    }
  }

  async function onSetCover(id: string) {
    setPending(true);
    try { await setCover(id); } finally { setPending(false); }
  }

  async function onDelete(id: string) {
    if (!confirm("¿Borrar esta foto?")) return;
    setPending(true);
    try { await deleteFoto(id); } finally { setPending(false); }
  }

  return (
    <div className="space-y-4">
      {/* Portada + grilla */}
      {portada ? (
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-3">
          <button
            type="button"
            onClick={() => setLightbox(fotos.indexOf(portada))}
            className="md:col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto bg-cream-200 rounded-2xl overflow-hidden relative group"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={portada.url} alt={portada.alt ?? ""} className="w-full h-full object-cover group-hover:scale-105 transition" />
            <span className="badge absolute top-3 left-3 bg-white/95 text-teal">
              <Star className="w-3 h-3 mr-1 fill-mustard text-mustard" /> Portada
            </span>
          </button>

          {otras.slice(0, 4).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setLightbox(fotos.indexOf(f))}
              className="aspect-[4/3] bg-cream-200 rounded-2xl overflow-hidden relative group"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.url} alt={f.alt ?? ""} className="w-full h-full object-cover group-hover:scale-105 transition" />
            </button>
          ))}

          {otras.length > 4 && (
            <button
              type="button"
              onClick={() => setLightbox(4)}
              className="absolute right-4 bottom-4 bg-white/95 text-teal text-xs font-medium rounded-full px-3 py-1.5 shadow-soft hover:bg-white"
            >
              +{otras.length - 4} fotos
            </button>
          )}
        </div>
      ) : (
        <div className="aspect-[16/7] bg-cream-200 rounded-2xl flex items-center justify-center text-teal-700/40">
          Sin fotos
        </div>
      )}

      {/* Acciones por foto */}
      {fotos.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {fotos.map((f) => (
            <div key={f.id} className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.url} alt="" className="w-20 h-20 object-cover rounded-lg border border-teal/10" />
              <div className="absolute inset-0 bg-teal/0 hover:bg-teal/40 transition rounded-lg flex items-center justify-center gap-1 opacity-0 hover:opacity-100">
                {!f.es_portada && (
                  <button
                    type="button"
                    onClick={() => onSetCover(f.id)}
                    disabled={pending}
                    title="Marcar como portada"
                    className="bg-white p-1.5 rounded text-mustard hover:bg-mustard hover:text-white transition"
                  >
                    <Star className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onDelete(f.id)}
                  disabled={pending}
                  title="Borrar"
                  className="bg-white p-1.5 rounded text-burnt hover:bg-burnt hover:text-white transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              {f.es_portada && (
                <span className="absolute -top-1 -right-1 bg-mustard text-white rounded-full p-0.5">
                  <Star className="w-2.5 h-2.5 fill-white" />
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Subir fotos */}
      <label className="btn-secondary cursor-pointer inline-flex">
        <ImagePlus className="w-4 h-4" />
        {pending ? "Subiendo…" : "Agregar fotos"}
        <input type="file" accept="image/*" multiple className="hidden" onChange={onUpload} disabled={pending} />
      </label>

      {/* Lightbox */}
      {current && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 text-white/80 hover:text-white"
            onClick={(e) => { e.stopPropagation(); setLightbox(null); }}
          >
            <X className="w-8 h-8" />
          </button>
          {total > 1 && (
            <>
              <button
                className="absolute left-4 text-white/80 hover:text-white"
                onClick={(e) => { e.stopPropagation(); move(-1); }}
              >
                <ChevronLeft className="w-10 h-10" />
              </button>
              <button
                className="absolute right-4 text-white/80 hover:text-white"
                onClick={(e) => { e.stopPropagation(); move(1); }}
              >
                <ChevronRight className="w-10 h-10" />
              </button>
            </>
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.url}
            alt={current.alt ?? ""}
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80 text-sm">
            {lightbox! + 1} / {total}
          </div>
        </div>
      )}
    </div>
  );
}
