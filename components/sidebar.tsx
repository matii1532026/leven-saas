"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./logo";
import { LayoutDashboard, Users, KanbanSquare, Building2, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/dashboard", label: "Inicio", icon: LayoutDashboard },
  { href: "/leads", label: "Leads", icon: Users },
  { href: "/pipeline", label: "Pipeline", icon: KanbanSquare },
  { href: "/propiedades", label: "Propiedades", icon: Building2 }
];

export function Sidebar({ email }: { email?: string }) {
  const pathname = usePathname();
  return (
    <aside className="hidden md:flex w-64 bg-teal text-cream-50 min-h-screen flex-col">
      <div className="p-6 border-b border-cream-50/10">
        <Logo variant="light" />
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {nav.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition",
                active
                  ? "bg-cream-50/10 text-cream-50 font-medium"
                  : "text-cream-50/70 hover:bg-cream-50/5 hover:text-cream-50"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-3 border-t border-cream-50/10">
        <div className="px-3 py-2 text-xs text-cream-100/60 truncate">{email}</div>
        <form action="/auth/signout" method="post">
          <button className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm text-cream-50/70 hover:bg-cream-50/5 hover:text-cream-50 transition">
            <LogOut className="w-4 h-4" /> Cerrar sesión
          </button>
        </form>
      </div>
    </aside>
  );
}
