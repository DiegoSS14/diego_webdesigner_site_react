import { getWhatsAppLink } from "@/lib/contact";

export function HeroSection() {
  const whatsappLink = getWhatsAppLink("hero");
  const isAvailable = process.env.NEXT_PUBLIC_AVAILABLE_STATUS === "true";

  return (
    <section className="flex min-h-[680px] items-center overflow-hidden bg-[radial-gradient(circle_at_82%_38%,rgba(200,197,203,0.34),transparent_19rem),var(--color-background)] pt-[116px] pb-12 min-[860px]:min-h-[620px]" aria-labelledby="hero-title">
      <div className="mx-auto grid w-[calc(100%-40px)] max-w-[1120px] gap-11 min-[860px]:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)] min-[860px]:items-center">
        {isAvailable ? (
          <div className="mb-[-24px] flex w-max items-center gap-2 text-xs font-bold text-muted min-[860px]:absolute">
            <span className="h-2 w-2 rounded-full bg-[#16a34a]" aria-hidden="true" />
            Disponível para novos projetos
          </div>
        ) : null}

        <div>
          <h1 id="hero-title" className="m-0 max-w-[720px] text-[clamp(40px,10vw,68px)] leading-[1.04] tracking-[-2.8px] font-[650] [&_em]:block [&_em]:font-editorial [&_em]:font-medium [&_em]:tracking-[-1.6px]">
            Sites e Landing Pages que{" "}
            <em>transformam cliques em clientes.</em>
          </h1>
          <p className="mt-6 mb-0 max-w-[620px] text-[17px] leading-[1.65] text-muted">
            Desenvolvo páginas rápidas, modernas e pensadas para o celular,
            preparadas para receber tráfego do Google e Instagram e facilitar
            contatos diretos no WhatsApp.
          </p>

          <div className="mt-7 flex flex-wrap gap-[10px]">
            {whatsappLink ? (
              <a
                className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-ink px-5 text-sm font-bold text-white transition-[transform,background] duration-[150ms] ease-out hover:-translate-y-0.5"
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                data-cta="whatsapp-hero"
              >
                Solicitar orçamento no WhatsApp
              </a>
            ) : (
              <span
                className="inline-flex min-h-[52px] cursor-not-allowed items-center justify-center rounded-full bg-[#77767b] px-5 text-sm font-bold text-white opacity-[0.72] transition-[transform,background] duration-[150ms] ease-out"
                aria-label="WhatsApp aguardando configuração antes da publicação"
              >
                Solicitar orçamento no WhatsApp
              </span>
            )}
            <a className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-outline bg-white px-5 text-sm font-bold transition-[transform,background] duration-[150ms] ease-out hover:-translate-y-0.5" href="#projetos">
              Ver projetos
            </a>
          </div>
        </div>

        <div className="hidden min-[860px]:block" aria-hidden="true">
          <div className="ml-auto w-[390px] max-w-full rotate-[1.5deg] overflow-hidden rounded-[20px] border border-outline bg-white shadow-[0_24px_60px_rgba(27,27,30,0.1)]">
            <div className="flex h-[42px] items-center gap-[6px] border-b border-[#ebe7e7] px-[14px] [&_span]:h-[7px] [&_span]:w-[7px] [&_span]:rounded-full [&_span]:bg-outline">
              <span />
              <span />
              <span />
            </div>
            <div className="flex min-h-[300px] flex-col justify-center bg-[linear-gradient(135deg,transparent_52%,rgba(28,27,28,0.06)_52%),#f1eded] p-[38px]">
              <div className="mb-4 text-[11px] uppercase tracking-[1.4px]">Presença digital</div>
              <div className="text-[34px] leading-[1.05] tracking-[-1.5px] font-bold [&_em]:font-editorial [&_em]:font-medium">
                Sua empresa,
                <br />
                <em>com presença.</em>
              </div>
              <div className="mt-7 w-max rounded-full bg-ink px-4 py-3 text-[11px] font-bold text-white">Converse conosco</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
