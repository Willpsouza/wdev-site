import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Logotipo W.DEV — tipográfico, minimalista e tecnológico.
 * O marcador remete a um cursor de terminal, sutil e sofisticado.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="W.DEV — voltar ao início"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span
        aria-hidden="true"
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-400/10 font-mono text-sm font-bold text-sky-300 transition-colors group-hover:border-sky-400/60"
      >
        W
      </span>
      <span className="font-mono text-base font-semibold tracking-tight text-slate-50">
        W.DEV
      </span>
    </Link>
  );
}
