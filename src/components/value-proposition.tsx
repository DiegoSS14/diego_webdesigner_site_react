import { services, valuePillars } from "@/lib/content";

export function ValueProposition() {
  return (
    <section className="bg-white py-[72px] min-[760px]:py-24" aria-labelledby="value-title">
      <div className="mx-auto w-[calc(100%-40px)] max-w-[1120px]">
        <div className="max-w-[670px]">
          <p className="mb-3 text-[13px] font-bold text-muted">O que ofereço</p>
          <h2 id="value-title" className="m-0 text-[clamp(30px,7vw,46px)] leading-[1.12] tracking-[-1.8px] [&_em]:font-editorial [&_em]:font-medium">
            Estrutura pensada para <em>gerar resultados</em>
          </h2>
        </div>

        <div className="mt-9 grid gap-3 min-[760px]:grid-cols-3">
          {valuePillars.map((pillar, index) => (
            <article className="flex min-h-[210px] flex-col rounded-[20px] border border-outline bg-surface-soft p-[22px]" key={pillar.title}>
              <span className="font-mono text-xs text-muted">0{index + 1}</span>
              <h3 className="mt-[52px] mb-2 text-xl tracking-[-0.4px]">{pillar.title}</h3>
              <p className="m-0 text-sm leading-[1.6] text-muted">{pillar.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-3 grid gap-3 min-[760px]:grid-cols-2">
          {services.map((service) => (
            <article className="min-h-[180px] border-t border-outline pt-5 pb-1 min-[760px]:min-h-[150px]" key={service.title}>
              <h3 className="mt-2 mb-[10px] text-2xl">{service.title}</h3>
              <p className="m-0 text-sm leading-[1.6] text-muted">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
