/* eslint-disable @next/next/no-img-element */

type LogoVariant = "dark" | "light" | "compact" | "stacked";

// Dos versiones del isotipo con transparencia limpia:
// - teal: para fondos claros (login / signup / cards crema)
// - cream: para fondos oscuros (sidebar teal / landing hero teal)
const MARK_TEAL = "/logo-mark-teal.png";
const MARK_CREAM = "/logo-mark-cream.png";

export function LogoMark({
  className = "",
  size = 32,
  color
}: {
  className?: string;
  size?: number;
  color?: string;
}) {
  const isLight =
    color !== undefined &&
    /^#?(f|e|d)/i.test(color.replace("#", ""));
  const src = isLight ? MARK_CREAM : MARK_TEAL;
  return (
    <img
      src={src}
      alt="Leven"
      width={size}
      height={size}
      className={className}
      style={{ display: "block", objectFit: "contain" }}
    />
  );
}

export function Logo({ variant = "dark" }: { variant?: LogoVariant }) {
  const isLight = variant === "light";
  // Texto en el mismo color que el isotipo: crema sobre fondos oscuros, teal sobre fondos claros.
  const textCls = isLight ? "text-cream-50" : "text-teal";
  const markSize = variant === "stacked" ? 96 : 28;
  const wrapCls =
    variant === "stacked"
      ? "flex flex-col items-center gap-3"
      : "flex items-center gap-2";
  const textSize = variant === "stacked" ? "text-3xl" : "text-xl";
  return (
    <div className={wrapCls}>
      <LogoMark size={markSize} color={isLight ? "#F4EFE6" : "#0E4A47"} />
      <span className={`font-display font-semibold ${textSize} tracking-tight leading-none ${textCls}`}>
        Leven
      </span>
    </div>
  );
}
