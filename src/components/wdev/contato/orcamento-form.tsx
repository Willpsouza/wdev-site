"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  PencilLine,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { waLink } from "@/lib/site-config";
import {
  agendamentoMicrocopy,
  detalhesMax,
  dominioOrientacao,
  dominioOptions,
  errors as errorMessages,
  fields,
  funcionalidadeOptions,
  investimentoNota,
  investimentoOptions,
  identidadeOptions,
  objetivoOptions,
  orcamento,
  prazoNota,
  prazoOptions,
  projetoOptions,
  segmentoOptions,
} from "@/lib/contato-content";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "../icons";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

/* -------------------------------------------------------------------------- */
/*                              Estado do formulário                          */
/* -------------------------------------------------------------------------- */

type FormData = {
  nome: string;
  whatsapp: string;
  negocio: string;
  segmento: string;
  segmentoOutro: string;
  projeto: string;
  objetivo: string[];
  funcionalidades: string[];
  funcionalidadeOutro: string;
  dominio: string;
  dominioUrl: string;
  identidade: string;
  prazo: string;
  investimento: string;
  detalhes: string;
  referencia: string;
  consent: boolean;
};

type FieldKey = keyof FormData;
type FormErrors = Partial<Record<FieldKey, string>>;
type Step = "form" | "review" | "done";

const initialData: FormData = {
  nome: "",
  whatsapp: "",
  negocio: "",
  segmento: "",
  segmentoOutro: "",
  projeto: "",
  objetivo: [],
  funcionalidades: [],
  funcionalidadeOutro: "",
  dominio: "",
  dominioUrl: "",
  identidade: "",
  prazo: "",
  investimento: "",
  detalhes: "",
  referencia: "",
  consent: false,
};

/** Ordem para focar o primeiro campo com erro no envio. */
const fieldOrder: { key: FieldKey; id: string }[] = [
  { key: "nome", id: "orcamento-nome" },
  { key: "whatsapp", id: "orcamento-whatsapp" },
  { key: "projeto", id: "orcamento-projeto" },
  { key: "detalhes", id: "orcamento-detalhes" },
  { key: "segmentoOutro", id: "orcamento-segmento-outro" },
  { key: "referencia", id: "orcamento-referencia" },
  { key: "consent", id: "orcamento-consent" },
];

/* -------------------------------------------------------------------------- */
/*                                  Helpers                                   */
/* -------------------------------------------------------------------------- */

/** Máscara de telefone brasileiro: (00) 00000-0000 / (00) 0000-0000. */
function maskPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 11);
  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

/** Normaliza/valida URL opcional. Retorna "" (vazio), URL normalizada ou null (inválida). */
function normalizeUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(candidate);
    if (!url.hostname.includes(".")) return null;
    // Auditoria: nunca aceitar credenciais embutidas na URL (seriam
    // copiadas para a mensagem do WhatsApp).
    if (url.username || url.password) return null;
    if (url.toString().length > 300) return null;
    return url.toString();
  } catch {
    return null;
  }
}

function validate(data: FormData): FormErrors {
  const errs: FormErrors = {};
  const digits = data.whatsapp.replace(/\D/g, "");

  if (data.nome.trim().length < 2 || data.nome.trim().length > 120) errs.nome = errorMessages.nome;
  if (data.detalhes.trim().length > detalhesMax) errs.detalhes = errorMessages.detalhes;
  if (!digits) errs.whatsapp = errorMessages.whatsappRequired;
  else if (digits.length < 10 || digits.length > 11) errs.whatsapp = errorMessages.whatsappInvalid;
  if (!data.projeto) errs.projeto = errorMessages.projeto;
  if (!data.detalhes.trim()) errs.detalhes = errorMessages.detalhes;
  if (data.segmento === "Outro" && !data.segmentoOutro.trim()) {
    errs.segmentoOutro = errorMessages.segmentoOutro;
  }
  if (data.referencia.trim() && normalizeUrl(data.referencia) === null) {
    errs.referencia = errorMessages.referencia;
  }
  if (!data.consent) errs.consent = errorMessages.consent;

  return errs;
}

/* -------------------------------------------------------------------------- */
/*              Rascunho local (localStorage) — nunca sai do aparelho          */
/* -------------------------------------------------------------------------- */

const DRAFT_KEY = "wdev-orcamento-draft-v1";
const DRAFT_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
const INITIAL_DRAFT_JSON = JSON.stringify(initialData);

/** String segura com limite de tamanho (defesa contra dados corrompidos). */
function asString(value: unknown, max = 600): string {
  return typeof value === "string" ? value.slice(0, max) : "";
}

function asStringArray(value: unknown, max = 24): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string").slice(0, max);
}

/**
 * Valida o rascunho lido do localStorage contra o formato atual do
 * formulário. Retorna null quando vazio/corrompido — nunca joga lixo no
 * estado. Estrutura evoluída (novo campo) preenche com o valor inicial.
 */
function sanitizeDraft(raw: unknown): FormData | null {
  if (typeof raw !== "object" || raw === null) return null;
  const draft = raw as Record<string, unknown>;
  const candidate: FormData = {
    nome: asString(draft.nome, 120),
    whatsapp: asString(draft.whatsapp, 20),
    negocio: asString(draft.negocio, 120),
    segmento: asString(draft.segmento, 80),
    segmentoOutro: asString(draft.segmentoOutro, 120),
    projeto: asString(draft.projeto, 80),
    objetivo: asStringArray(draft.objetivo),
    funcionalidades: asStringArray(draft.funcionalidades),
    funcionalidadeOutro: asString(draft.funcionalidadeOutro, 120),
    dominio: asString(draft.dominio, 40),
    dominioUrl: asString(draft.dominioUrl, 300),
    identidade: asString(draft.identidade, 80),
    prazo: asString(draft.prazo, 80),
    investimento: asString(draft.investimento, 80),
    detalhes: asString(draft.detalhes, 2000),
    referencia: asString(draft.referencia, 300),
    // Auditoria/LGPD: consentimento nunca é restaurado do rascunho.
    consent: false,
  };
  const hasAnything =
    candidate.nome !== "" ||
    candidate.whatsapp !== "" ||
    candidate.negocio !== "" ||
    candidate.segmento !== "" ||
    candidate.projeto !== "" ||
    candidate.objetivo.length > 0 ||
    candidate.funcionalidades.length > 0 ||
    candidate.detalhes !== "" ||
    candidate.referencia !== "";
  return hasAnything ? candidate : null;
}

/**
 * §19 — mensagem estruturada para o WhatsApp.
 * Somente campos preenchidos entram na mensagem; a URL é codificada
 * centralmente em `waLink()`. Nenhum dado é enviado a servidores.
 */
function buildMessage(data: FormData, referenciaNormalizada: string): string {
  const lines: string[] = [orcamento.whatsappIntro, ""];

  lines.push(`Nome: ${data.nome.trim()}`);
  if (data.negocio.trim()) lines.push(`Negócio: ${data.negocio.trim()}`);
  if (data.segmento) {
    lines.push(
      `Segmento: ${data.segmento === "Outro" ? data.segmentoOutro.trim() : data.segmento}`
    );
  }
  if (data.projeto) lines.push(`Projeto: ${data.projeto}`);
  if (data.objetivo.length) lines.push(`Objetivo: ${data.objetivo.join(", ")}`);
  if (data.funcionalidades.length) {
    const funcs = data.funcionalidades.map((f) =>
      f === "Outro" && data.funcionalidadeOutro.trim()
        ? `Outro (${data.funcionalidadeOutro.trim()})`
        : f
    );
    lines.push(`Funcionalidades: ${funcs.join(", ")}`);
  }
  if (data.dominio) {
    lines.push(
      `Domínio: ${
        data.dominio === "Sim" && data.dominioUrl.trim()
          ? `Sim (${data.dominioUrl.trim()})`
          : data.dominio
      }`
    );
  }
  if (data.identidade) lines.push(`Identidade visual: ${data.identidade}`);
  if (data.prazo) lines.push(`Prazo desejado: ${data.prazo}`);
  if (data.investimento) lines.push(`Investimento: ${data.investimento}`);
  if (referenciaNormalizada) lines.push(`Referência: ${referenciaNormalizada}`);
  if (data.detalhes.trim()) lines.push("", `Detalhes: ${data.detalhes.trim()}`);

  return lines.join("\n");
}

/* -------------------------------------------------------------------------- */
/*                              Subcomponentes                                */
/* -------------------------------------------------------------------------- */

function RequiredChip({ required }: { required: boolean }) {
  return (
    <span
      className={cn(
        "ml-2 align-middle text-xs font-normal",
        required ? "text-slate-400" : "text-slate-600"
      )}
    >
      ({required ? "obrigatório" : "opcional"})
    </span>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 flex items-start gap-1.5 text-sm text-red-300">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}

/** ID estável e ASCII-safe para inputs (evita acentos em seletores CSS). */
function slugId(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
}

/** Cartão de seleção única (RadioGroup) com título e descrição. */
function RadioCard({
  name,
  value,
  label,
  description,
  checked,
  onChange,
  errorId,
}: {
  name: string;
  value: string;
  label: string;
  description?: string;
  checked: boolean;
  onChange: (value: string) => void;
  errorId?: string;
}) {
  const id = `${name}-${slugId(value)}`;
  return (
    <div className="relative h-full">
      <RadioGroupItem
        value={value}
        id={id}
        className="peer sr-only"
        aria-describedby={errorId}
      />
      <Label
        htmlFor={id}
        className={cn(
          "flex h-full cursor-pointer flex-col gap-1 rounded-2xl border border-slate-400/10 bg-slate-400/[0.02] p-4 text-sm font-normal text-slate-200 transition-colors",
          "hover:border-slate-400/25 hover:bg-slate-400/[0.04]",
          "peer-focus-visible:ring-2 peer-focus-visible:ring-sky-400 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-slate-950",
          "peer-checked:border-sky-400/60 peer-checked:bg-sky-400/[0.06]"
        )}
      >
        <span className="flex items-center gap-2 text-base font-medium text-slate-50">
          <Check
            aria-hidden="true"
            className={cn(
              "h-4 w-4 text-sky-400 transition-opacity",
              checked ? "opacity-100" : "opacity-0"
            )}
          />
          {label}
        </span>
        {description ? (
          <span className="text-sm leading-relaxed text-slate-400">{description}</span>
        ) : null}
      </Label>
    </div>
  );
}

/** Opção de múltipla escolha (checkbox) com cartão. */
function CheckboxCard({
  group,
  value,
  checked,
  onToggle,
  describedBy,
}: {
  group: string;
  value: string;
  checked: boolean;
  onToggle: (value: string, checked: boolean | "indeterminate") => void;
  describedBy?: string;
}) {
  const id = `${group}-${slugId(value)}`;
  return (
    <Label
      htmlFor={id}
      className={cn(
        "flex h-full min-h-11 cursor-pointer items-start gap-3 rounded-xl border border-slate-400/10 bg-slate-400/[0.02] px-4 py-3 text-sm font-normal text-slate-200 transition-colors",
        "hover:border-slate-400/25 hover:bg-slate-400/[0.04]",
        "has-[[data-state=checked]]:border-sky-400/50 has-[[data-state=checked]]:bg-sky-400/[0.05]"
      )}
    >
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={(c) => onToggle(value, c)}
        className="mt-0.5"
        aria-describedby={describedBy}
      />
      <span>{value}</span>
    </Label>
  );
}

/* -------------------------------------------------------------------------- */
/*                             Componente principal                           */
/* -------------------------------------------------------------------------- */

export function OrcamentoForm() {
  const [data, setData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [step, setStep] = useState<Step>("form");
  const [submitting, setSubmitting] = useState(false);
  /** Libera a gravação do rascunho só DEPOIS da restauração (evita apagar
   *  o rascunho com o estado inicial vazio no primeiro render). */
  const [hydrated, setHydrated] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  /* Restauração do rascunho local — uma vez, pós-hidratação (SSR-safe).
     Dentro de rAF: leitura do storage é assíncrona em relação à pintura
     inicial (sem cascata de render no commit); imperceptível (formulário
     está abaixo da dobra). */
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(DRAFT_KEY);
        if (raw) {
          const parsed: unknown = JSON.parse(raw);
          const envelope =
            typeof parsed === "object" && parsed !== null
              ? (parsed as { savedAt?: unknown; data?: unknown })
              : null;
          const savedAt = typeof envelope?.savedAt === "number" ? envelope.savedAt : 0;
          // Auditoria/LGPD: rascunho antigo (sem data) ou vencido é descartado.
          if (!envelope || Date.now() - savedAt > DRAFT_MAX_AGE_MS) {
            window.localStorage.removeItem(DRAFT_KEY);
          } else {
            const draft = sanitizeDraft(envelope.data);
            if (draft) setData(draft);
          }
        }
      } catch {
        /* rascunho corrompido ou storage indisponível — formulário começa vazio */
      }
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  /* Gravação com debounce de 500ms — cada tecla não toca no storage. */
  useEffect(() => {
    if (!hydrated) return;
    const timer = window.setTimeout(() => {
      try {
        if (JSON.stringify(data) === INITIAL_DRAFT_JSON) {
          window.localStorage.removeItem(DRAFT_KEY);
        } else {
          window.localStorage.setItem(
            DRAFT_KEY,
            JSON.stringify({ savedAt: Date.now(), data: { ...data, consent: false } })
          );
        }
      } catch {
        /* modo privado / storage cheio — rascunho é um extra, nunca um erro */
      }
    }, 500);
    return () => window.clearTimeout(timer);
  }, [data, hydrated]);

  /* Solicitação enviada pelo WhatsApp = rascunho cumpriu seu papel. */
  useEffect(() => {
    if (step === "done") {
      try {
        window.localStorage.removeItem(DRAFT_KEY);
      } catch {
        /* storage indisponível — sem impacto no fluxo */
      }
    }
  }, [step]);

  const update = (field: FieldKey, value: FormData[FieldKey]) => {
    setData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  const toggleArray = (
    field: "objetivo" | "funcionalidades",
    value: string,
    checked: boolean | "indeterminate"
  ) => {
    setData((prev) => {
      const current = prev[field];
      const next =
        checked === true
          ? current.includes(value)
            ? current
            : [...current, value]
          : current.filter((v) => v !== value);
      return { ...prev, [field]: next };
    });
  };

  const referenciaNormalizada = useMemo(() => normalizeUrl(data.referencia) ?? "", [
    data.referencia,
  ]);

  /** §18/§19 — link do WhatsApp gerado a partir dos dados atuais. */
  const waHref = useMemo(() => waLink(buildMessage(data, referenciaNormalizada)), [
    data,
    referenciaNormalizada,
  ]);

  /** Ao mudar de etapa, leva o painel à tela e move o foco (acessibilidade). */
  useEffect(() => {
    if (step !== "form") {
      panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      panelRef.current?.focus();
    }
  }, [step]);

  /** §16 — "Enviando..." durante a transição para o resumo. */
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting) return;

    const errs = validate(data);
    setErrors(errs);

    if (Object.keys(errs).length > 0) {
      const first = fieldOrder.find(({ key }) => errs[key]);
      if (first) document.getElementById(first.id)?.focus();
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setStep("review");
    }, 450);
  };

  const showError = (key: FieldKey): string | undefined => {
    const message = errors[key];
    return message ? `${key}-erro` : undefined;
  };

  /* ----------------------------- Etapa: REVISÃO ---------------------------- */
  if (step === "review") {
    const rows: { label: string; value: string }[] = [
      { label: "Nome", value: data.nome.trim() },
      { label: "Negócio", value: data.negocio.trim() },
      {
        label: "Segmento",
        value: data.segmento
          ? data.segmento === "Outro"
            ? data.segmentoOutro.trim()
            : data.segmento
          : "",
      },
      { label: "Projeto", value: data.projeto },
      { label: "Objetivo", value: data.objetivo.join(", ") },
      {
        label: "Funcionalidades",
        value: data.funcionalidades
          .map((f) =>
            f === "Outro" && data.funcionalidadeOutro.trim()
              ? `Outro (${data.funcionalidadeOutro.trim()})`
              : f
          )
          .join(", "),
      },
      { label: "Prazo", value: data.prazo },
      { label: "Investimento", value: data.investimento },
    ];

    return (
      <div
        ref={panelRef}
        tabIndex={-1}
        className="scroll-mt-24 rounded-3xl border border-sky-400/25 bg-gradient-to-b from-sky-400/[0.06] to-background/60 p-6 focus:outline-none sm:p-10"
      >
        <h3 className="text-balance text-2xl font-semibold tracking-tight text-slate-50">
          {orcamento.review.title}
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
          {orcamento.review.text}
        </p>

        <dl className="mt-8 divide-y divide-slate-400/5 rounded-2xl border border-slate-400/10 bg-slate-400/[0.02]">
          {rows.map((row) => (
            <div
              key={row.label}
              className="grid gap-1 px-5 py-4 sm:grid-cols-[180px_1fr] sm:gap-4"
            >
              <dt className="text-sm font-medium text-slate-300">{row.label}</dt>
              <dd className="text-sm leading-relaxed text-slate-50">
                {row.value || (
                  <span className="text-slate-500">{orcamento.review.notInformed}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="h-12 wdev-cta bg-sky-500 px-6 text-base font-medium text-slate-950 hover:bg-sky-400"
          >
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setStep("done")}
              aria-label="Enviar pelo WhatsApp com a mensagem preparada"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {orcamento.review.waButton}
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-12 border-slate-400/15 bg-transparent px-6 text-base text-slate-200 hover:bg-slate-400/5 hover:text-slate-50"
            onClick={() => setStep("form")}
          >
            <PencilLine className="h-4 w-4" aria-hidden="true" />
            {orcamento.review.editButton}
          </Button>
        </div>

        <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-slate-500">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-400/70" aria-hidden="true" />
          {orcamento.privacyNote}
        </p>
      </div>
    );
  }

  /* ------------------------------ Etapa: ENVIO ----------------------------- */
  if (step === "done") {
    return (
      <div
        ref={panelRef}
        tabIndex={-1}
        role="status"
        className="scroll-mt-24 rounded-3xl border border-sky-400/25 bg-gradient-to-b from-sky-400/[0.06] to-background/60 p-6 text-center focus:outline-none sm:p-10"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-400/25 bg-sky-400/10">
          <CheckCircle2 className="h-7 w-7 text-sky-300" aria-hidden="true" />
        </div>
        <h3 className="mt-5 text-balance text-2xl font-semibold tracking-tight text-slate-50">
          {orcamento.done.title}
        </h3>
        <p className="mx-auto mt-3 max-w-xl text-pretty text-sm leading-relaxed text-slate-300 sm:text-base">
          {orcamento.done.message}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="h-12 wdev-cta bg-sky-500 px-6 text-base font-medium text-slate-950 hover:bg-sky-400"
          >
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir o WhatsApp com a mensagem preparada"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {orcamento.done.reopen}
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-12 border-slate-400/15 bg-transparent px-6 text-base text-slate-200 hover:bg-slate-400/5 hover:text-slate-50"
            onClick={() => setStep("form")}
          >
            <PencilLine className="h-4 w-4" aria-hidden="true" />
            {orcamento.done.edit}
          </Button>
        </div>

        <p className="mt-6 text-xs text-slate-500">{orcamento.done.note}</p>
      </div>
    );
  }

  /* ----------------------------- Etapa: FORM ------------------------------- */
  return (
    <div className="mx-auto mt-10 max-w-3xl">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-10"
        aria-labelledby="orcamento-title"
      >
        {/* ------------------------------------------------ Sobre você ------- */}
        <fieldset>
          <legend className="text-lg font-semibold text-slate-50">Sobre você</legend>
          <div className="mt-4 space-y-5 rounded-2xl border border-slate-400/10 bg-slate-400/[0.02] p-5 sm:p-6">
            <div>
              <Label htmlFor="orcamento-nome" className="text-sm font-medium text-slate-50">
                {fields.nome.label}
                <RequiredChip required />
              </Label>
              <Input
                id="orcamento-nome"
                name="nome"
                type="text"
                autoComplete="name"
                placeholder={fields.nome.placeholder}
                value={data.nome}
                onChange={(e) => update("nome", e.target.value)}
                aria-invalid={Boolean(errors.nome)}
                aria-describedby={showError("nome")}
                className="mt-2 border-slate-400/15 bg-background/60 text-slate-50 placeholder:text-slate-600 focus-visible:ring-sky-400"
              />
              <FieldError id="orcamento-nome-erro" message={errors.nome} />
            </div>

            <div>
              <Label
                htmlFor="orcamento-whatsapp"
                className="text-sm font-medium text-slate-50"
              >
                {fields.whatsapp.label}
                <RequiredChip required />
              </Label>
              <Input
                id="orcamento-whatsapp"
                name="whatsapp"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder={fields.whatsapp.placeholder}
                value={data.whatsapp}
                onChange={(e) => update("whatsapp", maskPhone(e.target.value))}
                aria-invalid={Boolean(errors.whatsapp)}
                aria-describedby={cn(
                  { "orcamento-whatsapp-hint": !errors.whatsapp },
                  showError("whatsapp")
                )}
                className="mt-2 border-slate-400/15 bg-background/60 text-slate-50 placeholder:text-slate-600 focus-visible:ring-sky-400"
              />
              <p id="orcamento-whatsapp-hint" className="mt-2 text-xs text-slate-500">
                {fields.whatsapp.hint}
              </p>
              <FieldError id="orcamento-whatsapp-erro" message={errors.whatsapp} />
            </div>

            <div>
              <Label htmlFor="orcamento-negocio" className="text-sm font-medium text-slate-50">
                {fields.negocio.label}
                <RequiredChip required={false} />
              </Label>
              <Input
                id="orcamento-negocio"
                name="negocio"
                type="text"
                autoComplete="organization"
                placeholder={fields.negocio.placeholder}
                value={data.negocio}
                onChange={(e) => update("negocio", e.target.value)}
                className="mt-2 border-slate-400/15 bg-background/60 text-slate-50 placeholder:text-slate-600 focus-visible:ring-sky-400"
              />
            </div>

            <div>
              <Label
                htmlFor="orcamento-segmento"
                className="text-sm font-medium text-slate-50"
              >
                {fields.segmento.label}
                <RequiredChip required={false} />
              </Label>
              {/*
                Select nativo: totalmente controlado com value="" (sem divergência
                de hidratação), acessível e com o seletor nativo do sistema no
                celular — melhor UX para um formulário de contato.
              */}
              <div className="relative mt-2">
                <select
                  id="orcamento-segmento"
                  value={data.segmento}
                  onChange={(e) => update("segmento", e.target.value)}
                  aria-invalid={Boolean(errors.segmentoOutro)}
                  aria-describedby={showError("segmentoOutro")}
                  className={cn(
                    "h-11 w-full appearance-none rounded-md border border-slate-400/15 bg-background/60 px-3 pr-10 text-sm text-slate-50",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950",
                    data.segmento ? "text-slate-50" : "text-slate-600"
                  )}
                >
                  <option value="" disabled>
                    {fields.segmento.placeholder}
                  </option>
                  {segmentoOptions.map((option) => (
                    <option key={option} value={option} className="bg-background text-slate-50">
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                />
              </div>

              {data.segmento === "Outro" ? (
                <div className="mt-3">
                  <Label
                    htmlFor="orcamento-segmento-outro"
                    className="text-sm font-medium text-slate-50"
                  >
                    {fields.segmento.outroLabel}
                    <RequiredChip required />
                  </Label>
                  <Input
                    id="orcamento-segmento-outro"
                    type="text"
                    placeholder={fields.segmento.outroPlaceholder}
                    value={data.segmentoOutro}
                    onChange={(e) => update("segmentoOutro", e.target.value)}
                    aria-invalid={Boolean(errors.segmentoOutro)}
                    aria-describedby={showError("segmentoOutro")}
                    className="mt-2 border-slate-400/15 bg-background/60 text-slate-50 placeholder:text-slate-600 focus-visible:ring-sky-400"
                  />
                  <FieldError
                    id="orcamento-segmento-outro-erro"
                    message={errors.segmentoOutro}
                  />
                </div>
              ) : null}
            </div>
          </div>
        </fieldset>

        {/* --------------------------------------------- Sobre o projeto ----- */}
        <fieldset>
          <legend className="text-lg font-semibold text-slate-50">Sobre o projeto</legend>
          <div className="mt-4 space-y-6 rounded-2xl border border-slate-400/10 bg-slate-400/[0.02] p-5 sm:p-6">
            {/* §6 — Tipo de projeto (obrigatório) */}
            <div>
              <p id="orcamento-projeto-legend" className="text-sm font-medium text-slate-50">
                {fields.projeto.label}
                <RequiredChip required />
              </p>
              <RadioGroup
                aria-labelledby="orcamento-projeto-legend"
                aria-required="true"
                aria-invalid={Boolean(errors.projeto)}
                aria-describedby={showError("projeto")}
                value={data.projeto}
                onValueChange={(value) => update("projeto", value)}
                className="mt-3 grid gap-3 sm:grid-cols-2"
              >
                {projetoOptions.map((option) => (
                  <RadioCard
                    key={option.value}
                    name="orcamento-projeto"
                    value={option.value}
                    label={option.value}
                    description={option.description}
                    checked={data.projeto === option.value}
                    onChange={(value) => update("projeto", value)}
                    errorId="orcamento-projeto-erro"
                  />
                ))}
              </RadioGroup>
              <FieldError id="orcamento-projeto-erro" message={errors.projeto} />
            </div>

            {/* §7 — Objetivo (múltipla escolha) */}
            <div>
              <p id="orcamento-objetivo-legend" className="text-sm font-medium text-slate-50">
                {fields.objetivo.label}
                <RequiredChip required={false} />
              </p>
              <p
                id="orcamento-objetivo-hint"
                className="mt-1 text-xs text-slate-500"
              >
                {fields.objetivo.hint}
              </p>
              <div
                role="group"
                aria-labelledby="orcamento-objetivo-legend"
                aria-describedby="orcamento-objetivo-hint"
                className="mt-3 grid gap-2.5 sm:grid-cols-2"
              >
                {objetivoOptions.map((option) => (
                  <CheckboxCard
                    key={option}
                    group="orcamento-objetivo"
                    value={option}
                    checked={data.objetivo.includes(option)}
                    onToggle={(value, checked) => toggleArray("objetivo", value, checked)}
                  />
                ))}
              </div>
            </div>

            {/* §8 — Funcionalidades (múltipla escolha) */}
            <div>
              <p
                id="orcamento-funcionalidades-legend"
                className="text-sm font-medium text-slate-50"
              >
                {fields.funcionalidades.label}
                <RequiredChip required={false} />
              </p>
              <div
                role="group"
                aria-labelledby="orcamento-funcionalidades-legend"
                className="mt-3 grid gap-2.5 sm:grid-cols-2"
              >
                {funcionalidadeOptions.map((option) => (
                  <CheckboxCard
                    key={option}
                    group="orcamento-funcionalidades"
                    value={option}
                    checked={data.funcionalidades.includes(option)}
                    onToggle={(value, checked) =>
                      toggleArray("funcionalidades", value, checked)
                    }
                  />
                ))}
              </div>

              {/* §8 — microcopy do Agendamento */}
              {data.funcionalidades.includes("Agendamento") ? (
                <p
                  role="status"
                  className="mt-3 rounded-xl border border-sky-400/25 bg-sky-400/[0.05] px-4 py-3 text-sm leading-relaxed text-sky-100"
                >
                  {agendamentoMicrocopy}
                </p>
              ) : null}

              {/* §8 — campo adicional para "Outro" */}
              {data.funcionalidades.includes("Outro") ? (
                <div className="mt-3">
                  <Label
                    htmlFor="orcamento-funcionalidade-outro"
                    className="text-sm font-medium text-slate-50"
                  >
                    {fields.funcionalidades.outroLabel}
                    <RequiredChip required={false} />
                  </Label>
                  <Input
                    id="orcamento-funcionalidade-outro"
                    type="text"
                    placeholder={fields.funcionalidades.outroPlaceholder}
                    value={data.funcionalidadeOutro}
                    onChange={(e) => update("funcionalidadeOutro", e.target.value)}
                    className="mt-2 border-slate-400/15 bg-background/60 text-slate-50 placeholder:text-slate-600 focus-visible:ring-sky-400"
                  />
                </div>
              ) : null}
            </div>

            {/* §13 — Descrição (obrigatório, 1000 caracteres) */}
            <div>
              <Label
                htmlFor="orcamento-detalhes"
                className="text-sm font-medium text-slate-50"
              >
                {fields.detalhes.label}
                <RequiredChip required />
              </Label>
              <Textarea
                id="orcamento-detalhes"
                name="detalhes"
                placeholder={fields.detalhes.placeholder}
                value={data.detalhes}
                onChange={(e) => update("detalhes", e.target.value.slice(0, detalhesMax))}
                maxLength={detalhesMax}
                rows={6}
                aria-invalid={Boolean(errors.detalhes)}
                aria-describedby={cn(
                  { "orcamento-detalhes-contador": !errors.detalhes },
                  showError("detalhes")
                )}
                className="mt-2 resize-y border-slate-400/15 bg-background/60 text-slate-50 placeholder:text-slate-600 focus-visible:ring-sky-400"
              />
              <p
                id="orcamento-detalhes-contador"
                className="mt-2 text-right font-mono text-xs text-slate-500"
              >
                {data.detalhes.length}/{detalhesMax}
              </p>
              <FieldError id="orcamento-detalhes-erro" message={errors.detalhes} />
            </div>
          </div>
        </fieldset>

        {/* ----------------------------------- Preferências e contexto ------- */}
        <fieldset>
          <legend className="text-lg font-semibold text-slate-50">
            Preferências e contexto
          </legend>
          <div className="mt-4 space-y-6 rounded-2xl border border-slate-400/10 bg-slate-400/[0.02] p-5 sm:p-6">
            {/* §9 — Domínio */}
            <div>
              <p id="orcamento-dominio-legend" className="text-sm font-medium text-slate-50">
                {fields.dominio.label}
                <RequiredChip required={false} />
              </p>
              <RadioGroup
                aria-labelledby="orcamento-dominio-legend"
                value={data.dominio}
                onValueChange={(value) => update("dominio", value)}
                className="mt-3 grid gap-2.5 sm:grid-cols-3"
              >
                {dominioOptions.map((option) => (
                  <RadioCard
                    key={option}
                    name="orcamento-dominio"
                    value={option}
                    label={option}
                    checked={data.dominio === option}
                    onChange={(value) => update("dominio", value)}
                  />
                ))}
              </RadioGroup>

              {data.dominio === "Sim" ? (
                <div className="mt-3">
                  <Label
                    htmlFor="orcamento-dominio-url"
                    className="text-sm font-medium text-slate-50"
                  >
                    {fields.dominio.simFieldLabel}
                    <RequiredChip required={false} />
                  </Label>
                  <Input
                    id="orcamento-dominio-url"
                    type="text"
                    placeholder={fields.dominio.simFieldPlaceholder}
                    value={data.dominioUrl}
                    onChange={(e) => update("dominioUrl", e.target.value)}
                    className="mt-2 border-slate-400/15 bg-background/60 text-slate-50 placeholder:text-slate-600 focus-visible:ring-sky-400"
                  />
                </div>
              ) : null}

              {data.dominio === "Não" ? (
                <p className="mt-3 rounded-xl border border-slate-400/10 bg-slate-400/[0.02] px-4 py-3 text-sm leading-relaxed text-slate-300">
                  {dominioOrientacao}
                </p>
              ) : null}
            </div>

            {/* §10 — Identidade visual */}
            <div>
              <p
                id="orcamento-identidade-legend"
                className="text-sm font-medium text-slate-50"
              >
                {fields.identidade.label}
                <RequiredChip required={false} />
              </p>
              <RadioGroup
                aria-labelledby="orcamento-identidade-legend"
                value={data.identidade}
                onValueChange={(value) => update("identidade", value)}
                className="mt-3 grid gap-2.5 sm:grid-cols-2"
              >
                {identidadeOptions.map((option) => (
                  <RadioCard
                    key={option}
                    name="orcamento-identidade"
                    value={option}
                    label={option}
                    checked={data.identidade === option}
                    onChange={(value) => update("identidade", value)}
                  />
                ))}
              </RadioGroup>
            </div>

            {/* §11 — Prazo + microcopy fixa */}
            <div>
              <p id="orcamento-prazo-legend" className="text-sm font-medium text-slate-50">
                {fields.prazo.label}
                <RequiredChip required={false} />
              </p>
              <RadioGroup
                aria-labelledby="orcamento-prazo-legend"
                value={data.prazo}
                onValueChange={(value) => update("prazo", value)}
                className="mt-3 grid gap-2.5 sm:grid-cols-2"
              >
                {prazoOptions.map((option) => (
                  <RadioCard
                    key={option}
                    name="orcamento-prazo"
                    value={option}
                    label={option}
                    checked={data.prazo === option}
                    onChange={(value) => update("prazo", value)}
                  />
                ))}
              </RadioGroup>
              <p
                id="orcamento-prazo-nota"
                className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-slate-500"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-slate-600" aria-hidden="true" />
                {prazoNota}
              </p>
            </div>

            {/* §12 — Investimento (opcional) */}
            <div>
              <p
                id="orcamento-investimento-legend"
                className="text-sm font-medium text-slate-50"
              >
                {fields.investimento.label}
                <RequiredChip required={false} />
              </p>
              <RadioGroup
                aria-labelledby="orcamento-investimento-legend"
                value={data.investimento}
                onValueChange={(value) => update("investimento", value)}
                className="mt-3 grid gap-2.5 sm:grid-cols-2"
              >
                {investimentoOptions.map((option) => (
                  <RadioCard
                    key={option}
                    name="orcamento-investimento"
                    value={option}
                    label={option}
                    checked={data.investimento === option}
                    onChange={(value) => update("investimento", value)}
                  />
                ))}
              </RadioGroup>
              <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-slate-500">
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-slate-600"
                  aria-hidden="true"
                />
                {investimentoNota}
              </p>
            </div>

            {/* §14 — Referência (URL opcional) */}
            <div>
              <Label
                htmlFor="orcamento-referencia"
                className="text-sm font-medium text-slate-50"
              >
                {fields.referencia.label}
                <RequiredChip required={false} />
              </Label>
              <Input
                id="orcamento-referencia"
                name="referencia"
                type="url"
                inputMode="url"
                placeholder={fields.referencia.placeholder}
                value={data.referencia}
                onChange={(e) => update("referencia", e.target.value)}
                aria-invalid={Boolean(errors.referencia)}
                aria-describedby={showError("referencia")}
                className="mt-2 border-slate-400/15 bg-background/60 text-slate-50 placeholder:text-slate-600 focus-visible:ring-sky-400"
              />
              <FieldError id="orcamento-referencia-erro" message={errors.referencia} />
            </div>
          </div>
        </fieldset>

        {/* ---------------------------------- Consentimento + envio (§15/§21) */}
        <fieldset>
          <legend className="sr-only">Consentimento e envio</legend>
          <div className="space-y-4 rounded-2xl border border-slate-400/10 bg-slate-400/[0.02] p-5 sm:p-6">
            <div>
              <Label
                htmlFor="orcamento-consent"
                className={cn(
                  "flex cursor-pointer items-start gap-3 text-sm font-normal leading-relaxed text-slate-200",
                  errors.consent && "text-red-200"
                )}
              >
                <Checkbox
                  id="orcamento-consent"
                  checked={data.consent}
                  onCheckedChange={(c) => update("consent", c === true)}
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={showError("consent")}
                  className="mt-0.5"
                />
                <span>{orcamento.consent.text}</span>
              </Label>
              <p className="mt-2 pl-8 text-sm">
                <Link
                  href="/privacidade"
                  className="font-medium text-sky-300 underline-offset-4 hover:underline"
                >
                  {orcamento.consent.linkLabel}
                </Link>
              </p>
              <FieldError id="orcamento-consent-erro" message={errors.consent} />
            </div>

            {/* §21 — nota de privacidade junto ao formulário */}
            <p className="flex items-start gap-2 text-xs leading-relaxed text-slate-500">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-sky-400/70"
                aria-hidden="true"
              />
              {orcamento.privacyNote}
            </p>

            <Button
              type="submit"
              size="lg"
              disabled={submitting}
              className="h-12 w-full wdev-cta bg-sky-500 text-base font-medium text-slate-950 hover:bg-sky-400 sm:w-auto sm:px-8"
            >
              {submitting ? (
                <>
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950/30 border-t-slate-950"
                  />
                  {orcamento.submit.sending}
                </>
              ) : (
                orcamento.submit.idle
              )}
            </Button>
          </div>
        </fieldset>
      </form>
    </div>
  );
}

/** §4 — Seção completa do formulário (#orcamento). */
export function OrcamentoSection() {
  return (
    <section
      id="orcamento"
      aria-labelledby="orcamento-title"
      className="scroll-mt-24 wdev-band py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={orcamento.eyebrow}
          title={orcamento.title}
          subtitle={orcamento.text}
          id="orcamento-title"
        />
        <Reveal delay={0.1}>
          <OrcamentoForm />
        </Reveal>
      </div>
    </section>
  );
}
