"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export type Stage = "nuevo" | "contactado" | "visita" | "oferta" | "cerrado" | "perdido";

export async function createDeal(formData: FormData) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const payload = {
    owner_id: user.id,
    titulo: String(formData.get("titulo") || ""),
    stage: (String(formData.get("stage") || "nuevo")) as Stage,
    valor: formData.get("valor") ? Number(formData.get("valor")) : null,
    moneda: "USD",
    probabilidad: Number(formData.get("probabilidad") || 20),
    lead_id: String(formData.get("lead_id") || "") || null,
    propiedad_id: String(formData.get("propiedad_id") || "") || null
  };
  const { error } = await supabase.from("deals").insert(payload);
  if (error) throw new Error(error.message);
  revalidatePath("/pipeline");
}

export async function moveDeal(id: string, stage: Stage) {
  const supabase = createClient();
  const { error } = await supabase.from("deals").update({ stage, updated_at: new Date().toISOString() }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/pipeline");
}

export async function deleteDeal(id: string) {
  const supabase = createClient();
  const { error } = await supabase.from("deals").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/pipeline");
}
