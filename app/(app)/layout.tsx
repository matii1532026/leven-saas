import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Sidebar } from "@/components/sidebar";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  return (
    <div className="min-h-screen flex bg-cream-50">
      <Sidebar email={user.email ?? undefined} />
      <main className="flex-1 p-8 max-w-7xl">{children}</main>
    </div>
  );
}
