import { getWhatsAppLink } from "@/lib/contact";

export function SiteHeader() {
  const whatsappLink = getWhatsAppLink("header");

  return (
    <header className="absolute top-[18px] z-10 w-full">
      <nav
        className="mx-auto grid h-16 w-[calc(100%-40px)] max-w-[1120px] grid-cols-[1fr_auto] items-center gap-3 rounded-full border border-outline bg-white/[0.94] py-2 pr-2 pl-[18px] shadow-[0_8px_24px_-4px_rgba(0,0,0,0.05)] backdrop-blur-[12px] min-[720px]:grid-cols-[1fr_auto_auto] min-[720px]:pl-[22px]"
        aria-label="Navegação principal"
      >
        <a className="flex min-w-0 items-baseline gap-2" href="#" aria-label="Diego — início">
          <span className="text-xl font-bold tracking-[-0.5px]">Diego</span>
          <span className="font-editorial text-[17px] italic text-muted">Web Designer</span>
        </a>

        <div className="hidden items-center gap-6 mr-2 text-sm text-muted min-[720px]:flex [&_a]:transition-colors [&_a]:duration-[150ms] [&_a]:ease-out [&_a:hover]:text-ink">
          <a href="#projetos">Projetos</a>
          <a href="#processo">Como funciona</a>
        </div>

        {whatsappLink ? (
          <a
            className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-ink px-4 text-[13px] font-bold text-white"
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            data-cta="whatsapp-header"
          >
            Orçamento
          </a>
        ) : (
          <span className="inline-flex min-h-[46px] cursor-not-allowed items-center justify-center rounded-full bg-[#77767b] px-4 text-[13px] font-bold text-white opacity-[0.72]" aria-label="CTA WhatsApp aguardando configuração">
            Orçamento
          </span>
        )}
      </nav>
    </header>
  );
}
