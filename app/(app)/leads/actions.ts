"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createLead(formData: FormData) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const payload = {
    owner_id: user.id,
    nombre: String(formData.get("nombre") || ""),
    email: String(formData.get("email") || "") || null,
    telefono: String(formData.get("telefono") || "") || null,
    origen: String(formData.get("origen") || "web"),
    interes: String(formData.get("interes") || "") || null,
    presupuesto: formData.get("presupuesto") ? Number(formData.get("presupuesto")) : null,
    notas: String(formData.get("notas") || "") || null
  };

  const { error } = await supabase.from("leads").insert(payload);
  if (error) throw new Error(error.message);
  revalidatePath("/leads");
  redirect("/leads");
}

export async function deleteLead(id: string) {
  const supabase = createClient();
  const { error } = await supabase.from("leads").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/leads");
}
