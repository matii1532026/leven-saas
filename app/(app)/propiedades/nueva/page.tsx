import { PageHeader } from "@/components/page-header";
import { createPropiedad } from "../actions";
import Link from "next/link";

export default function NuevaPropiedadPage() {
  return (
    <>
      <PageHeader title="Nueva propiedad" subtitle="Agregá un inmueble a tu cartera" />
      <form action={createPropiedad} encType="multipart/form-data" className="card p-8 max-w-3xl space-y-5">
        <div className="grid md:grid-cols-2 gap-5">
          <div className="md:col-span-2">
            <label className="label">Título *</label>
            <input name="titulo" required className="input" placeholder="Casa 3 amb en Palermo Soho" />
          </div>
          <div>
            <label className="label">Tipo</label>
            <select name="tipo" defaultValue="casa" className="input">
              <option value="casa">Casa</option>
              <option value="departamento">Departamento</option>
              <option value="terreno">Terreno</option>
              <option value="local">Local</option>
              <option value="oficina">Oficina</option>
              <option value="otro">Otro</option>
            </select>
          </div>
          <div>
            <label className="label">Operación</label>
            <select name="operacion" defaultValue="venta" className="input">
              <option value="venta">Venta</option>
              <option value="alquiler">Alquiler</option>
              <option value="alquiler_temporal">Alquiler temporal</option>
            </select>
          </div>
          <div>
            <label className="label">Estado</label>
            <select name="estado" defaultValue="disponible" className="input">
              <option value="disponible">Disponible</option>
              <option value="reservada">Reservada</option>
              <option value="vendida">Vendida</option>
              <option value="pausada">Pausada</option>
            </select>
          </div>
          <div>
            <label className="label">Precio</label>
            <div className="flex gap-2">
              <input name="precio" type="number" min="0" className="input flex-1" />
              <select name="moneda" defaultValue="USD" className="input w-24">
                <option>USD</option><option>ARS</option><option>EUR</option>
              </select>
            </div>
          </div>
          <div>
            <label className="label">Dirección</label>
            <input name="direccion" className="input" />
          </div>
          <div>
            <label className="label">Ciudad</label>
            <input name="ciudad" className="input" />
          </div>
          <div>
            <label className="label">Provincia</label>
            <input name="provincia" className="input" />
          </div>
          <div>
            <label className="label">Superficie (m²)</label>
            <input name="superficie_m2" type="number" step="0.01" className="input" />
          </div>
          <div className="grid grid-cols-3 gap-3 md:col-span-2">
            <div><label className="label">Ambientes</label><input name="ambientes" type="number" className="input" /></div>
            <div><label className="label">Dormitorios</label><input name="dormitorios" type="number" className="input" /></div>
            <div><label className="label">Baños</label><input name="banos" type="number" className="input" /></div>
          </div>
          <div className="md:col-span-2">
            <label className="label">Foto de portada</label>
            <input name="cover" type="file" accept="image/*" className="input" />
          </div>
          <div className="md:col-span-2">
            <label className="label">Descripción</label>
            <textarea name="descripcion" rows={4} className="input" />
          </div>
        </div>
        <div className="flex gap-3">
          <button type="submit" className="btn-primary">Guardar propiedad</button>
          <Link href="/propiedades" className="btn-secondary">Cancelar</Link>
        </div>
      </form>
    </>
  );
}
