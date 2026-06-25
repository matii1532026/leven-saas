"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function sanitizeName(name: string) {
  return name.replace(/[^a-zA-Z0-9.-]/g, "_");
}

async function uploadOneFoto(
  supabase: ReturnType<typeof createClient>,
  userId: string,
  propiedadId: string,
  file: File
) {
  const path = `${userId}/${propiedadId}/${Date.now()}-${sanitizeName(file.name)}`;
  const { error: upErr } = await supabase.storage
    .from("propiedades")
    .upload(path, file, { contentType: file.type, upsert: false });
  if (upErr) throw new Error(upErr.message);
  const { data: pub } = supabase.storage.from("propiedades").getPublicUrl(path);
  return { url: pub.publicUrl, storage_path: path };
}

// ---------------------------------------------------------------------------
// Create
// ---------------------------------------------------------------------------

export async function createPropiedad(formData: FormData) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const payload = {
    owner_id: user.id,
    titulo: String(formData.get("titulo") || ""),
    descripcion: String(formData.get("descripcion") || "") || null,
    tipo: String(formData.get("tipo") || "casa"),
    operacion: String(formData.get("operacion") || "venta"),
    estado: String(formData.get("estado") || "disponible"),
    precio: formData.get("precio") ? Number(formData.get("precio")) : null,
    moneda: String(formData.get("moneda") || "USD"),
    direccion: String(formData.get("direccion") || "") || null,
    ciudad: String(formData.get("ciudad") || "") || null,
    provincia: String(formData.get("provincia") || "") || null,
    ambientes: formData.get("ambientes") ? Number(formData.get("ambientes")) : null,
    dormitorios: formData.get("dormitorios") ? Number(formData.get("dormitorios")) : null,
    banos: formData.get("banos") ? Number(formData.get("banos")) : null,
    superficie_m2: formData.get("superficie_m2") ? Number(formData.get("superficie_m2")) : null,
    cover_url: null as string | null
  };

  const { data: nueva, error } = await supabase
    .from("propiedades")
    .insert(payload)
    .select("id")
    .single();
  if (error) throw new Error(error.message);

  // Subir fotos (input "fotos" admite múltiples). El trigger se encarga de cover_url.
  const fotos = formData.getAll("fotos").filter((f): f is File => f instanceof File && f.size > 0);
  if (fotos.length > 0) {
    const uploads = await Promise.all(fotos.map((f) => uploadOneFoto(supabase, user.id, nueva.id, f)));
    const rows = uploads.map((u, idx) => ({
      propiedad_id: nueva.id,
      owner_id: user.id,
      url: u.url,
      storage_path: u.storage_path,
      posicion: idx,
      es_portada: idx === 0
    }));
    const { error: fErr } = await supabase.from("propiedad_fotos").insert(rows);
    if (fErr) throw new Error(fErr.message);
  }

  revalidatePath("/propiedades");
  redirect(`/propiedades/${nueva.id}`);
}

// ---------------------------------------------------------------------------
// Update
// ---------------------------------------------------------------------------

export async function updatePropiedad(id: string, formData: FormData) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const payload = {
    titulo: String(formData.get("titulo") || ""),
    descripcion: String(formData.get("descripcion") || "") || null,
    tipo: String(formData.get("tipo") || "casa"),
    operacion: String(formData.get("operacion") || "venta"),
    estado: String(formData.get("estado") || "disponible"),
    precio: formData.get("precio") ? Number(formData.get("precio")) : null,
    moneda: String(formData.get("moneda") || "USD"),
    direccion: String(formData.get("direccion") || "") || null,
    ciudad: String(formData.get("ciudad") || "") || null,
    provincia: String(formData.get("provincia") || "") || null,
    ambientes: formData.get("ambientes") ? Number(formData.get("ambientes")) : null,
    dormitorios: formData.get("dormitorios") ? Number(formData.get("dormitorios")) : null,
    banos: formData.get("banos") ? Number(formData.get("banos")) : null,
    superficie_m2: formData.get("superficie_m2") ? Number(formData.get("superficie_m2")) : null,
    updated_at: new Date().toISOString()
  };

  const { error } = await supabase.from("propiedades").update(payload).eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath(`/propiedades/${id}`);
  revalidatePath("/propiedades");
  redirect(`/propiedades/${id}`);
}

// ---------------------------------------------------------------------------
// Delete
// ---------------------------------------------------------------------------

export async function deletePropiedad(id: string) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Borrar archivos del bucket antes de borrar la propiedad
  const { data: fotos } = await supabase
    .from("propiedad_fotos")
    .select("storage_path")
    .eq("propiedad_id", id);
  const paths = (fotos ?? []).map((f) => f.storage_path).filter((p): p is string => !!p);
  if (paths.length > 0) {
    await supabase.storage.from("propiedades").remove(paths);
  }

  const { error } = await supabase.from("propiedades").delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/propiedades");
  redirect("/propiedades");
}

// ---------------------------------------------------------------------------
// Galería
// ---------------------------------------------------------------------------

export async function uploadFotos(propiedadId: string, formData: FormData) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const fotos = formData.getAll("fotos").filter((f): f is File => f instanceof File && f.size > 0);
  if (fotos.length === 0) return;

  // Posición inicial = max(posicion) + 1
  const { data: ultimas } = await supabase
    .from("propiedad_fotos")
    .select("posicion")
    .eq("propiedad_id", propiedadId)
    .order("posicion", { ascending: false })
    .limit(1);
  const base = (ultimas?.[0]?.posicion ?? -1) + 1;

  // ¿Hay alguna portada ya?
  const { count: portadas } = await supabase
    .from("propiedad_fotos")
    .select("id", { count: "exact", head: true })
    .eq("propiedad_id", propiedadId)
    .eq("es_portada", true);

  const uploads = await Promise.all(fotos.map((f) => uploadOneFoto(supabase, user.id, propiedadId, f)));
  const rows = uploads.map((u, idx) => ({
    propiedad_id: propiedadId,
    owner_id: user.id,
    url: u.url,
    storage_path: u.storage_path,
    posicion: base + idx,
    es_portada: !portadas && idx === 0 // si no había portada, marcamos la primera nueva
  }));

  const { error } = await supabase.from("propiedad_fotos").insert(rows);
  if (error) throw new Error(error.message);

  revalidatePath(`/propiedades/${propiedadId}`);
  revalidatePath("/propiedades");
}

export async function deleteFoto(fotoId: string) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: foto, error: getErr } = await supabase
    .from("propiedad_fotos")
    .select("propiedad_id, storage_path")
    .eq("id", fotoId)
    .single();
  if (getErr) throw new Error(getErr.message);

  if (foto.storage_path) {
    await supabase.storage.from("propiedades").remove([foto.storage_path]);
  }

  const { error } = await supabase.from("propiedad_fotos").delete().eq("id", fotoId);
  if (error) throw new Error(error.message);

  revalidatePath(`/propiedades/${foto.propiedad_id}`);
  revalidatePath("/propiedades");
}

export async function setCover(fotoId: string) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: foto, error: getErr } = await supabase
    .from("propiedad_fotos")
    .select("propiedad_id")
    .eq("id", fotoId)
    .single();
  if (getErr) throw new Error(getErr.message);

  // Limpiar portada actual y setear la nueva (el índice único evita duplicados).
  const { error: clrErr } = await supabase
    .from("propiedad_fotos")
    .update({ es_portada: false })
    .eq("propiedad_id", foto.propiedad_id)
    .eq("es_portada", true);
  if (clrErr) throw new Error(clrErr.message);

  const { error: setErr } = await supabase
    .from("propiedad_fotos")
    .update({ es_portada: true })
    .eq("id", fotoId);
  if (setErr) throw new Error(setErr.message);

  revalidatePath(`/propiedades/${foto.propiedad_id}`);
  revalidatePath("/propiedades");
}
