import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Leven — Sistema operativo de ventas inmobiliarias",
  description:
    "CRM, pipeline y gestión de propiedades para corredores inmobiliarios. Construido para cerrar más operaciones.",
  icons: { icon: "/favicon.svg" }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
