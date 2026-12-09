import { getWhatsAppLink } from "@/lib/contact";
import { portfolioProjects } from "@/lib/content";

export function PortfolioSection() {
  const whatsappLink = getWhatsAppLink("portfolio");
  const previewBackgrounds = ["bg-[#e9ded8]", "bg-[#dfe0de]", "bg-[#dcd6cf]"];

  return (
    <section id="projetos" className="bg-background py-[72px] min-[760px]:py-24" aria-labelledby="projects-title">
      <div className="mx-auto w-[calc(100%-40px)] max-w-[1120px]">
        <div className="mb-7 grid gap-4 min-[760px]:grid-cols-[1fr_420px] min-[760px]:items-end">
          <div>
            <p className="mb-[10px] text-[13px] font-bold text-muted">Projetos conceituais</p>
            <h2 id="projects-title" className="m-0 text-[clamp(30px,7vw,46px)] leading-[1.12] tracking-[-1.8px] [&_em]:font-editorial [&_em]:font-medium">Projetos em <em>destaque</em></h2>
          </div>
          <p className="m-0 max-w-[420px] leading-[1.6] text-muted">
            Exemplos editáveis de páginas criadas com foco em autoridade,
            clareza e captação de clientes.
          </p>
        </div>

        <div className="grid gap-4 min-[760px]:grid-cols-3">
          {portfolioProjects.map((project, index) => (
            <article className="overflow-hidden rounded-[20px] border border-outline bg-white" key={project.name}>
              <div className={`grid h-[260px] place-items-center p-6 min-[760px]:h-[230px] ${previewBackgrounds[index]}`} aria-hidden="true">
                <div className="relative h-[190px] w-[86%] rotate-[-1deg] rounded-xl border border-[rgba(27,27,30,0.16)] bg-white/[0.82] p-[22px] shadow-[0_14px_30px_rgba(27,27,30,0.08)] min-[760px]:h-[170px]">
                  <span className="font-editorial text-xl italic">
                    {index === 0 ? "Lumina" : index === 1 ? "A&V" : "FORMA"}
                  </span>
                  <div className="mt-8 h-[30px] w-[58%] rounded-[4px] bg-ink opacity-[0.88]" />
                  <div className="absolute right-4 bottom-4 flex gap-[5px] [&_span]:h-[38px] [&_span]:w-7 [&_span]:bg-[rgba(27,27,30,0.18)]">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
              <div className="min-h-[230px] p-5">
                <div className="flex flex-wrap gap-2 text-[11px] font-bold text-muted">
                  <span>{project.segment}</span>
                  <span className="rounded-full border border-outline bg-surface-soft px-2 py-1">Demonstrativo</span>
                </div>
                <h3 className="mt-[18px] mb-2 text-xl leading-[1.25] tracking-[-0.4px]">{project.name}</h3>
                <p className="m-0 text-sm leading-[1.55] text-muted">{project.objective}</p>
                <span className="mt-[18px] block text-xs font-bold">{project.service}</span>
              </div>
            </article>
          ))}
        </div>

        {whatsappLink ? (
          <a
            className="mt-6 inline-flex min-h-[52px] items-center justify-center rounded-full bg-ink px-5 text-sm font-bold text-white"
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            data-cta="whatsapp-portfolio"
          >
            Quero um projeto semelhante
          </a>
        ) : (
          <span className="mt-6 inline-flex min-h-[52px] cursor-not-allowed items-center justify-center rounded-full bg-[#77767b] px-5 text-sm font-bold text-white opacity-[0.72]" aria-label="CTA aguardando configuração do WhatsApp">
            Quero um projeto semelhante
          </span>
        )}
      </div>
    </section>
  );
}
