import { createClient } from "@/lib/supabase/server";

export default async function TestPage() {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("propiedades")
    .select("*");

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">Test Supabase — propiedades</h1>

      <pre className="bg-neutral-900 text-neutral-100 rounded-lg p-4 text-sm overflow-auto">
        {JSON.stringify({ data, error }, null, 2)}
      </pre>
    </div>
  );
}
