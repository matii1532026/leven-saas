import Link from "next/link";
import { Logo, LogoMark } from "@/components/logo";
import {
  Building2, Users, KanbanSquare, BarChart3, Check, ArrowRight, Sparkles
} from "lucide-react";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-cream-50">
      {/* NAV */}
      <header className="sticky top-0 z-30 bg-cream-50/80 backdrop-blur border-b border-teal/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Logo />
          <nav className="hidden md:flex items-center gap-8 text-sm text-teal-700">
            <a href="#features" className="hover:text-teal">Funciones</a>
            <a href="#pipeline" className="hover:text-teal">Pipeline</a>
            <a href="#precios" className="hover:text-teal">Precios</a>
            <a href="#contacto" className="hover:text-teal">Contacto</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-teal-700 hover:text-teal">Ingresar</Link>
            <Link href="/signup" className="btn-primary text-sm py-2.5 px-4">Empezar gratis</Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 pt-20 pb-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-teal/5 text-teal-700 px-3 py-1.5 rounded-full text-xs font-medium mb-6">
              <Sparkles className="w-3.5 h-3.5" /> El sistema operativo de tu inmobiliaria
            </div>
            <h1 className="font-display text-5xl lg:text-6xl font-semibold text-teal leading-[1.05] tracking-tight">
              Vendé más propiedades. <br />
              <span className="text-burnt">Con menos planillas.</span>
            </h1>
            <p className="mt-6 text-lg text-teal-700/80 max-w-xl">
              Leven reúne tus leads, tu pipeline de ventas y tu cartera de inmuebles en un solo lugar.
              Diseñado para corredores que quieren cerrar, no perder tiempo.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/signup" className="btn-primary">
                Probar gratis 14 días <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="#features" className="btn-secondary">Ver funciones</a>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-teal-700/70">
              <div className="flex items-center gap-2"><Check className="w-4 h-4 text-mustard" /> Sin tarjeta</div>
              <div className="flex items-center gap-2"><Check className="w-4 h-4 text-mustard" /> Setup en 2 minutos</div>
              <div className="flex items-center gap-2"><Check className="w-4 h-4 text-mustard" /> En español</div>
            </div>
          </div>

          {/* Mockup */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-teal/10 via-mustard/10 to-burnt/10 rounded-3xl blur-2xl" />
            <div className="relative card p-6">
              <div className="flex items-center justify-between mb-5">
                <div className="text-sm font-medium text-teal">Pipeline de ventas</div>
                <div className="text-xs text-teal-700/60">5 oportunidades · USD 1.2M</div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { stage: "Contactado", color: "bg-mustard", deals: ["Casa Palermo", "PH Caballito"] },
                  { stage: "Visita", color: "bg-burnt", deals: ["Depto Belgrano"] },
                  { stage: "Oferta", color: "bg-teal", deals: ["Lote Pilar", "Local Recoleta"] }
                ].map((col) => (
                  <div key={col.stage} className="bg-cream-100 rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-3">
                      <div className={`w-2 h-2 rounded-full ${col.color}`} />
                      <span className="text-xs font-medium text-teal-700">{col.stage}</span>
                    </div>
                    <div className="space-y-2">
                      {col.deals.map((d) => (
                        <div key={d} className="bg-white rounded-lg p-2.5 border border-teal/5 text-xs text-teal-700 shadow-sm">
                          {d}
                          <div className="text-[10px] text-teal-700/50 mt-0.5">USD 220.000</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS / TRUST */}
      <section className="bg-teal text-cream-50 py-12">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8 text-center">
          {[
            { n: "+3.500", l: "Operaciones gestionadas" },
            { n: "92%", l: "Leads contactados < 24h" },
            { n: "2 min", l: "Setup inicial" },
            { n: "USD 18M", l: "En pipeline activo" }
          ].map((s) => (
            <div key={s.l}>
              <div className="text-3xl font-display font-semibold text-mustard">{s.n}</div>
              <div className="text-sm text-cream-100/80 mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl">
            <div className="text-burnt text-sm font-semibold uppercase tracking-wider mb-3">Funciones</div>
            <h2 className="font-display text-4xl text-teal font-semibold tracking-tight">
              Todo lo que necesita tu equipo para cerrar.
            </h2>
            <p className="text-teal-700/80 mt-4">
              Sin integraciones complejas. Sin meses de implementación. Empezás hoy.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              { icon: Users, title: "CRM de leads", desc: "Capturá, asigná y hacé seguimiento de prospectos con campos pensados para el rubro." },
              { icon: KanbanSquare, title: "Pipeline kanban", desc: "Arrastrá oportunidades por etapa. Sabé exactamente qué está por cerrar." },
              { icon: Building2, title: "Cartera de propiedades", desc: "Inmuebles con fotos, estado y vinculación directa a leads y operaciones." },
              { icon: BarChart3, title: "Dashboard de gestión", desc: "Métricas claras: conversión por etapa, origen de leads y forecast del mes." },
              { icon: Sparkles, title: "Diseñado en español", desc: "Pensado para el mercado latinoamericano. Sin traducciones torpes." },
              { icon: Check, title: "Multi-usuario", desc: "Sumá a tu equipo y mantené el control de quién trabaja qué oportunidad." }
            ].map((f) => (
              <div key={f.title} className="card p-6">
                <div className="w-11 h-11 rounded-xl bg-teal/5 text-teal flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-semibold text-teal">{f.title}</h3>
                <p className="text-sm text-teal-700/70 mt-2 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PIPELINE CALLOUT */}
      <section id="pipeline" className="bg-cream-100 py-24">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-burnt text-sm font-semibold uppercase tracking-wider mb-3">Cierre predecible</div>
            <h2 className="font-display text-4xl text-teal font-semibold tracking-tight">
              Tu pipeline, claro como un plano.
            </h2>
            <p className="text-teal-700/80 mt-4">
              Cada operación tiene su lugar. Visualizá el embudo completo, identificá cuellos de botella
              y enfocá al equipo en lo que mueve la aguja este mes.
            </p>
            <ul className="mt-6 space-y-3 text-teal-700">
              {["6 etapas configurables", "Drag-and-drop instantáneo", "Probabilidad de cierre por deal", "Forecast automático"].map((x) => (
                <li key={x} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-mustard/20 text-mustard flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </div>
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-6">
            <div className="grid grid-cols-2 gap-3">
              {["Nuevo","Contactado","Visita","Oferta"].map((s, i) => (
                <div key={s} className="rounded-xl p-3 bg-cream-50 border border-teal/10">
                  <div className="text-xs font-medium text-teal-700 mb-2">{s}</div>
                  <div className="space-y-1.5">
                    <div className="h-7 rounded bg-white border border-teal/10" />
                    <div className="h-7 rounded bg-white border border-teal/10" />
                    {i === 1 && <div className="h-7 rounded bg-white border border-teal/10" />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="precios" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-burnt text-sm font-semibold uppercase tracking-wider mb-3">Precios</div>
            <h2 className="font-display text-4xl text-teal font-semibold tracking-tight">Simple. Sin sorpresas.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { name: "Solo", price: "Gratis", desc: "Para empezar", features: ["1 usuario","Hasta 25 leads","Pipeline básico"], cta: "Empezar", highlight: false },
              { name: "Equipo", price: "USD 29", suffix: "/mes", desc: "El más elegido", features: ["Hasta 5 usuarios","Leads ilimitados","Pipeline avanzado","Cartera de propiedades"], cta: "Probar 14 días", highlight: true },
              { name: "Agencia", price: "USD 79", suffix: "/mes", desc: "Para inmobiliarias", features: ["Usuarios ilimitados","Reportes avanzados","API + integraciones","Soporte prioritario"], cta: "Hablar con ventas", highlight: false }
            ].map((p) => (
              <div key={p.name} className={`card p-7 ${p.highlight ? "ring-2 ring-burnt -translate-y-2" : ""}`}>
                {p.highlight && (
                  <div className="inline-block bg-burnt text-white text-xs font-semibold px-2.5 py-1 rounded-full mb-3">
                    Más elegido
                  </div>
                )}
                <h3 className="font-display text-xl text-teal font-semibold">{p.name}</h3>
                <p className="text-sm text-teal-700/60 mb-4">{p.desc}</p>
                <div className="flex items-baseline gap-1 mb-5">
                  <span className="font-display text-4xl font-semibold text-teal">{p.price}</span>
                  {p.suffix && <span className="text-teal-700/60 text-sm">{p.suffix}</span>}
                </div>
                <ul className="space-y-2 text-sm text-teal-700 mb-6">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-mustard" /> {f}
                    </li>
                  ))}
                </ul>
                <Link href="/signup" className={p.highlight ? "btn-accent w-full" : "btn-secondary w-full"}>
                  {p.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section id="contacto" className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="rounded-3xl bg-teal text-cream-50 p-12 md:p-16 text-center shadow-soft">
            <LogoMark className="w-12 h-12 mx-auto mb-6" color="#E5DDD0" />
            <h2 className="font-display text-4xl font-semibold tracking-tight">
              Empezá hoy. Cerrá esta semana.
            </h2>
            <p className="text-cream-100/80 mt-4 max-w-xl mx-auto">
              Activá tu cuenta en menos de dos minutos. Sin tarjeta, sin compromiso.
            </p>
            <Link href="/signup" className="btn-accent mt-8 inline-flex">
              Crear cuenta gratis <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-teal/10 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-teal-700/70">
          <Logo />
          <div>© {new Date().getFullYear()} Leven · Negocios inmobiliarios</div>
        </div>
      </footer>
    </main>
  );
}
