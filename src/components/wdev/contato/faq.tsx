import Link from "next/link";
import { waLink } from "@/lib/site-config";
import { contatoFaq } from "@/lib/contato-content";
import { Faq } from "../faq";

/**
 * §24 — FAQ comercial da página de contato.
 * A primeira resposta inclui link para /servicos#landing-page (âncora real,
 * verificada na Parte 07 — o bloco do serviço que exibe o valor inicial).
 */
export function ContatoFaq() {
  const items = contatoFaq.items.map((item) => ({
    question: item.question,
    answer:
      "answerText" in item && item.hasPlanLink ? (
        <>
          {item.answerText}{" "}
          <Link
            href="/servicos#landing-page"
            className="font-medium text-sky-300 underline-offset-4 hover:underline"
          >
            Ver planos e valores
          </Link>
          .
        </>
      ) : (
        "answer" in item
        ? item.answer
        : item.answerText
      ),
  }));

  return (
    <Faq
      items={items}
      eyebrow={contatoFaq.eyebrow}
      title={contatoFaq.title}
      titleId="contato-faq-title"
      doubtMessage="Olá, William! Tenho uma dúvida sobre orçamento antes de solicitar meu projeto."
    />
  );
}
