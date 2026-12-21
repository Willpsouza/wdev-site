import { Check, Minus } from "lucide-react";
import { comparison, type ComparisonValue } from "@/lib/site-config";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

function ComparisonCell({ value }: { value: ComparisonValue }) {
  if (value === "yes") {
    return (
      <span className="inline-flex justify-center">
        <Check className="h-4 w-4 text-sky-400" aria-label="Incluído" />
      </span>
    );
  }
  if (value === "no") {
    return (
      <span className="inline-flex justify-center">
        <Minus className="h-4 w-4 text-slate-700" aria-label="Não incluído" />
        <span className="sr-only">Não incluído</span>
      </span>
    );
  }
  return (
    <span className="text-[11px] leading-tight text-slate-500">{comparison.customLabel}</span>
  );
}

/**
 * Tabela comparativa dos serviços (10 recursos × 3 opções).
 * Compartilhada entre a Home (/planos) e a página de Serviços.
 * No mobile, rola horizontalmente dentro do próprio contêiner — sem overflow da página.
 */
export function ComparisonTable() {
  return (
    <div className="rounded-2xl border border-slate-400/10 bg-background/60 p-2 sm:p-4">
      <div className="overflow-x-auto">
        <Table className="min-w-[560px]">
          <TableHeader>
            <TableRow className="border-slate-400/10 hover:bg-transparent">
              <TableHead className="h-11 text-left text-sm font-medium text-slate-300">
                {comparison.columns[0]}
              </TableHead>
              <TableHead className="h-11 text-center text-sm font-medium text-slate-300">
                {comparison.columns[1]}
              </TableHead>
              <TableHead className="h-11 text-center text-sm font-medium text-sky-300">
                {comparison.columns[2]}
              </TableHead>
              <TableHead className="h-11 text-center text-sm font-medium text-slate-300">
                {comparison.columns[3]}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {comparison.rows.map((row) => (
              <TableRow key={row.feature} className="border-slate-400/5 hover:bg-slate-400/[0.02]">
                <TableCell className="py-3 text-sm text-slate-300">{row.feature}</TableCell>
                {row.values.map((value, i) => (
                  <TableCell key={`${row.feature}-${i}`} className="py-3 text-center">
                    <ComparisonCell value={value} />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
