import Link from "next/link";

export function PageHeader({
  title,
  subtitle,
  action
}: {
  title: string;
  subtitle?: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="flex items-end justify-between mb-8">
      <div>
        <h1 className="font-display text-3xl text-teal font-semibold tracking-tight">{title}</h1>
        {subtitle && <p className="text-teal-700/70 mt-1">{subtitle}</p>}
      </div>
      {action && (
        <Link href={action.href} className="btn-primary">
          {action.label}
        </Link>
      )}
    </div>
  );
}
