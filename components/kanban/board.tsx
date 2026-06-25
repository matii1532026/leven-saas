"use client";

import { useState, useTransition } from "react";
import {
  DndContext, DragOverlay, PointerSensor, useSensor, useSensors,
  type DragEndEvent, useDroppable, useDraggable
} from "@dnd-kit/core";
import { Trash2 } from "lucide-react";
import { moveDeal, deleteDeal, type Stage } from "@/app/(app)/pipeline/actions";
import { formatPrice } from "@/lib/utils";

const STAGES: { id: Stage; label: string; color: string }[] = [
  { id: "nuevo", label: "Nuevo", color: "bg-teal-300" },
  { id: "contactado", label: "Contactado", color: "bg-mustard" },
  { id: "visita", label: "Visita", color: "bg-burnt" },
  { id: "oferta", label: "Oferta", color: "bg-teal" },
  { id: "cerrado", label: "Cerrado", color: "bg-emerald-500" },
  { id: "perdido", label: "Perdido", color: "bg-rose-400" }
];

type Deal = {
  id: string;
  titulo: string;
  stage: Stage;
  valor: number | null;
  probabilidad: number | null;
};

export function KanbanBoard({ initialDeals }: { initialDeals: Deal[] }) {
  const [deals, setDeals] = useState<Deal[]>(initialDeals);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }));

  function handleDragEnd(e: DragEndEvent) {
    setActiveId(null);
    const overId = e.over?.id as Stage | undefined;
    const dealId = String(e.active.id);
    if (!overId || !STAGES.find((s) => s.id === overId)) return;
    const current = deals.find((d) => d.id === dealId);
    if (!current || current.stage === overId) return;
    setDeals((prev) => prev.map((d) => (d.id === dealId ? { ...d, stage: overId } : d)));
    startTransition(() => { moveDeal(dealId, overId); });
  }

  function handleDelete(id: string) {
    setDeals((prev) => prev.filter((d) => d.id !== id));
    startTransition(() => { deleteDeal(id); });
  }

  const activeDeal = deals.find((d) => d.id === activeId);

  return (
    <DndContext
      sensors={sensors}
      onDragStart={(e) => setActiveId(String(e.active.id))}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveId(null)}
    >
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {STAGES.map((stage) => {
          const list = deals.filter((d) => d.stage === stage.id);
          const total = list.reduce((s, d) => s + Number(d.valor ?? 0), 0);
          return (
            <Column key={stage.id} stage={stage} count={list.length} total={total}>
              {list.map((d) => (
                <Card key={d.id} deal={d} onDelete={() => handleDelete(d.id)} />
              ))}
            </Column>
          );
        })}
      </div>
      <DragOverlay>
        {activeDeal && (
          <div className="card p-3 w-64 rotate-2 shadow-lg">
            <div className="text-sm font-medium text-teal">{activeDeal.titulo}</div>
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
}

function Column({
  stage, count, total, children
}: { stage: { id: Stage; label: string; color: string }; count: number; total: number; children: React.ReactNode }) {
  const { isOver, setNodeRef } = useDroppable({ id: stage.id });
  return (
    <div
      ref={setNodeRef}
      className={`rounded-2xl p-3 min-h-[420px] transition ${isOver ? "bg-cream-200" : "bg-cream-100"}`}
    >
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${stage.color}`} />
          <span className="text-sm font-medium text-teal-700">{stage.label}</span>
          <span className="text-xs text-teal-700/50">({count})</span>
        </div>
      </div>
      {total > 0 && (
        <div className="text-[10px] text-teal-700/60 px-1 mb-2 uppercase tracking-wider">
          {formatPrice(total)}
        </div>
      )}
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Card({ deal, onDelete }: { deal: Deal; onDelete: () => void }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: deal.id });
  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`, opacity: isDragging ? 0.3 : 1 }
    : { opacity: isDragging ? 0.3 : 1 };
  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="card p-3 cursor-grab active:cursor-grabbing group"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="text-sm font-medium text-teal flex-1">{deal.titulo}</div>
        <button
          type="button"
          onMouseDown={(e) => e.stopPropagation()}
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          className="opacity-0 group-hover:opacity-100 text-teal-700/40 hover:text-burnt transition"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="flex items-center justify-between mt-2">
        <span className="text-xs text-teal-700/70">
          {deal.valor ? formatPrice(Number(deal.valor)) : "—"}
        </span>
        <span className="text-[10px] bg-mustard/15 text-mustard-600 px-2 py-0.5 rounded-full">
          {deal.probabilidad ?? 0}%
        </span>
      </div>
    </div>
  );
}
