"use client";

import { FormEvent, useState } from "react";

type Props = {
  endpoint: string;
  whatsappLink: string | null;
};

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm({ endpoint, whatsappLink }: Props) {
  const [status, setStatus] = useState<Status>(endpoint ? "idle" : "error");
  const [errorMessage, setErrorMessage] = useState(
    endpoint
      ? ""
      : "O formulário ainda não está configurado. Use o WhatsApp para iniciar a conversa.",
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!endpoint || status === "sending") return;

    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const contact = String(formData.get("contact") ?? "").trim();
    const project = String(formData.get("project") ?? "").trim();

    if (!name || !contact || !project) {
      setStatus("error");
      setErrorMessage("Preencha seu nome, um canal de contato e o tipo de projeto.");
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          contact,
          project,
          context: String(formData.get("context") ?? "").trim(),
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("request-failed");
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage(
        "Não foi possível enviar sua mensagem agora. Tente novamente ou use o WhatsApp.",
      );
    } finally {
      window.clearTimeout(timeout);
    }
  }

  return (
    <form className="grid w-full gap-[14px]" onSubmit={handleSubmit} noValidate={false}>
      <div className="grid gap-[7px]">
        <label className="text-[13px] font-bold" htmlFor="name">Nome</label>
        <input className="min-h-12 w-full rounded-xl border border-muted bg-[#1c1b1c] px-[14px] py-3 text-white" id="name" name="name" type="text" autoComplete="name" required />
      </div>

      <div className="grid gap-[7px]">
        <label className="text-[13px] font-bold" htmlFor="contact">WhatsApp ou e-mail</label>
        <input
          className="min-h-12 w-full rounded-xl border border-muted bg-[#1c1b1c] px-[14px] py-3 text-white"
          id="contact"
          name="contact"
          type="text"
          autoComplete="email"
          required
        />
      </div>

      <div className="grid gap-[7px]">
        <label className="text-[13px] font-bold" htmlFor="project">Tipo de projeto</label>
        <select className="min-h-12 w-full rounded-xl border border-muted bg-[#1c1b1c] px-[14px] py-3 text-white" id="project" name="project" required defaultValue="">
          <option value="" disabled>Selecione uma opção</option>
          <option value="Landing Page">Landing Page</option>
          <option value="Site Institucional">Site Institucional</option>
        </select>
      </div>

      <div className="grid gap-[7px]">
        <label className="text-[13px] font-bold" htmlFor="context">Contexto opcional</label>
        <textarea className="w-full resize-y rounded-xl border border-muted bg-[#1c1b1c] px-[14px] py-3 text-white" id="context" name="context" rows={4} />
      </div>

      <p className="mt-0.5 mb-0 text-xs leading-[1.5] text-[#c8c5cb]">
        Seus dados serão usados apenas para responder sobre este projeto.
      </p>

      <button
        className="min-h-[52px] cursor-pointer rounded-full border-0 bg-white text-sm font-bold text-ink disabled:cursor-not-allowed disabled:opacity-[0.55]"
        type="submit"
        disabled={!endpoint || status === "sending"}
      >
        {status === "sending" ? "Enviando..." : "Enviar mensagem"}
      </button>

      {status === "success" ? (
        <p className="rounded-xl bg-[#e5e2e1] px-[14px] py-3 text-[13px] leading-[1.5] text-[#1c1b1c]" role="status">
          Sua mensagem foi enviada com sucesso.
        </p>
      ) : null}

      {status === "error" ? (
        <div className="rounded-xl bg-[#ffdad6] px-[14px] py-3 text-[13px] leading-[1.5] text-[#690005] [&_p]:m-0 [&_a]:mt-2 [&_a]:inline-block [&_a]:font-extrabold [&_a]:underline" role="alert">
          <p>{errorMessage}</p>
          {whatsappLink ? (
            <a href={whatsappLink} target="_blank" rel="noreferrer" data-cta="whatsapp-form-error">
              Continuar pelo WhatsApp
            </a>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}
