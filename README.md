# Leven — Sistema operativo de ventas inmobiliarias

SaaS inmobiliario MVP construido con **Next.js 14 (App Router) + Supabase**.

Identidad visual: paleta Leven (teal `#0E4A47`, cream `#E5DDD0`, burnt `#C75A21`, mustard `#D89B2A`).

## Stack

- Next.js 14 · App Router · Server Actions
- Supabase (Auth + Postgres con RLS + Storage)
- Tailwind CSS (paleta custom Leven)
- dnd-kit (pipeline kanban)
- lucide-react (iconos)

## Estructura

```
app/
├── page.tsx                  # Landing pública
├── login, signup, auth/      # Flujo de autenticación
└── (app)/                    # Rutas protegidas
    ├── layout.tsx            # Shell (sidebar + auth check)
    ├── dashboard/            # KPIs y resumen
    ├── leads/                # CRM
    ├── pipeline/             # Kanban drag-and-drop
    └── propiedades/          # Cartera + storage de fotos
components/
├── logo.tsx, sidebar.tsx, page-header.tsx
└── kanban/board.tsx
lib/supabase/
├── client.ts, server.ts, middleware.ts
supabase/migrations/0001_init.sql
```

## Setup

### 1. Instalar dependencias

```bash
cd leven-saas
npm install
```

### 2. Crear proyecto Supabase

1. Ir a https://supabase.com → New project
2. Copiar la URL y la `anon key` (Settings → API)

### 3. Aplicar migración

Opción A — desde el SQL Editor de Supabase: pegar y ejecutar el contenido de `supabase/migrations/0001_init.sql`.

Opción B — con Supabase CLI:
```bash
supabase link --project-ref TU_REF
supabase db push
```

### 4. Variables de entorno

Copiar `.env.example` a `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 5. Correr en local

```bash
npm run dev
```

Abrir http://localhost:3000

### 6. Deploy a Vercel

1. `git init && git add . && git commit -m "init leven-saas"`
2. Push a un repo de GitHub
3. Importar en https://vercel.com/new
4. Agregar las env vars (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`)
5. En Supabase → Authentication → URL Configuration: agregar el dominio de Vercel como Site URL y Redirect URL

## Módulos del MVP

- ✅ Landing pública con branding Leven
- ✅ Auth (signup / login / logout) con Supabase
- ✅ Dashboard con KPIs reales
- ✅ Leads (CRUD + tabla)
- ✅ Pipeline kanban con drag-and-drop (6 etapas)
- ✅ Propiedades con upload de fotos a Supabase Storage
- ✅ RLS habilitado en todas las tablas (cada usuario ve sólo lo suyo)

## Roadmap sugerido (post-MVP)

- Multi-tenancy real con `organizations`
- Vista detalle por propiedad + galería múltiple
- Importación CSV de leads
- Notificaciones por email (Resend)
- Reportes PDF
- Integración con WhatsApp Business
- Portal público de listado de propiedades (`/p/[slug]`)

## Notas

- Las server actions usan `revalidatePath` para refrescar listados sin refetch manual.
- El bucket de Storage `propiedades` se crea automáticamente en la migración con policies públicas de lectura.
- El logo (`components/logo.tsx`) es una reinterpretación SVG de la marca Leven — si tenés el SVG original, reemplazá el componente.
