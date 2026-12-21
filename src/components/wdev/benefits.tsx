import {
  Palette,
  Smartphone,
  Zap,
  Search,
  FolderOpen,
} from "lucide-react";
import { benefits } from "@/lib/site-config";
import { WhatsAppIcon } from "./icons";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const icons = [Palette, Smartphone, Zap, Search, WhatsAppIcon, FolderOpen];

/** Benefícios: valor comercial, não tecnologia. SEO sem prometer posicionamento. */
export function Benefits() {
  return (
    <section
      aria-labelledby="beneficios-title"
      className="scroll-mt-24 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={benefits.eyebrow}
          title={benefits.title}
          id="beneficios-title"
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.items.map((item, index) => {
            const Icon = icons[index] ?? Palette;
            return (
              <li key={item.title}>
                <Reveal delay={(index % 3) * 0.08} className="h-full">
                  <div
                    data-card-light
                    className="group flex h-full items-start gap-4 rounded-xl border border-slate-400/10 bg-surface/50 p-5 transition-[border-color,background-color,box-shadow,transform] duration-300 ease-out hover:border-sky-400/30 hover:bg-surface hover:shadow-lg hover:shadow-black/20 motion-safe:hover:-translate-y-1"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-400/10 text-sky-300 transition-colors group-hover:bg-sky-400/15">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-medium text-slate-50">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{item.body}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
