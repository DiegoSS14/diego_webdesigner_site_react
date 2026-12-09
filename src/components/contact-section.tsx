import { getWhatsAppLink } from "@/lib/contact";
import { ContactForm } from "./contact-form";

export function ContactSection() {
  const whatsappLink = getWhatsAppLink("closing");
  const formEndpoint =
    process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim() ?? "";

  return (
    <section id="contato" className="bg-dark py-[72px] text-[#e5e2e1] min-[860px]:py-24" aria-labelledby="contact-title">
      <div className="mx-auto grid w-[calc(100%-40px)] max-w-[1120px] gap-11 min-[860px]:grid-cols-[1fr_420px] min-[860px]:items-start">
        <div>
          <p className="mb-3 text-[13px] font-bold text-[#c9c6c7]">Vamos conversar</p>
          <h2 id="contact-title" className="m-0 max-w-[620px] text-[clamp(34px,8vw,52px)] leading-[1.08] tracking-[-2px] text-white [&_em]:font-editorial [&_em]:font-medium">
            Pronto para <em>profissionalizar</em> sua presença online?
          </h2>
          <p className="mt-5 mb-0 max-w-[580px] leading-[1.65] text-[#c8c5cb]">
            Pare de depender apenas das redes sociais. Me conte sobre o seu
            projeto e vamos definir o melhor caminho.
          </p>

          {whatsappLink ? (
            <a
              className="mt-[26px] inline-flex min-h-[52px] items-center justify-center rounded-full bg-white px-5 text-sm font-extrabold text-ink"
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              data-cta="whatsapp-closing"
            >
              Conversar no WhatsApp
            </a>
          ) : (
            <span className="mt-[26px] inline-flex min-h-[52px] cursor-not-allowed items-center justify-center rounded-full bg-[#474648] px-5 text-sm font-extrabold text-[#c8c5cb]" aria-label="WhatsApp aguardando configuração">
              WhatsApp aguardando configuração
            </span>
          )}
        </div>

        <div className="rounded-[20px] border border-[#47464b] bg-[#1c1b1c] p-5 min-[860px]:p-6">
          <h3 className="mt-0 mb-[18px] text-xl text-white">Deixe uma mensagem</h3>
          <ContactForm endpoint={formEndpoint} whatsappLink={whatsappLink} />
        </div>
      </div>
    </section>
  );
}
