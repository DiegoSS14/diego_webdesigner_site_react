import { faqItems, processSteps } from "@/lib/content";

export function ProcessSection() {
  return (
    <section id="processo" className="bg-white py-[72px] min-[760px]:py-24" aria-labelledby="process-title">
      <div className="mx-auto w-[calc(100%-40px)] max-w-[1120px]">
        <div className="max-w-[650px]">
          <p className="mb-[10px] text-[13px] font-bold text-muted">Como funciona</p>
          <h2 id="process-title" className="m-0 text-[clamp(30px,7vw,46px)] leading-[1.12] tracking-[-1.8px] [&_em]:font-editorial [&_em]:font-medium">
            Do zero ao ar em <em>3 passos simples</em>
          </h2>
        </div>

        <div className="mt-9 grid gap-3 min-[760px]:grid-cols-3">
          {processSteps.map((step) => (
            <article className="min-h-[210px] rounded-[20px] border border-outline bg-surface-soft p-[22px]" key={step.number}>
              <span className="font-mono text-[13px] text-muted">{step.number}</span>
              <h3 className="mt-[52px] mb-2 text-xl tracking-[-0.4px]">{step.title}</h3>
              <p className="m-0 text-sm leading-[1.6] text-muted">{step.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 grid gap-[18px] border-t border-outline pt-7 min-[760px]:grid-cols-[280px_1fr]">
          <h3 className="m-0 text-2xl tracking-[-0.5px]">Perguntas frequentes</h3>
          <div className="border-t border-outline">
            {faqItems.map((item) => (
              <details className="border-b border-outline" key={item.question}>
                <summary data-faq-summary className="flex min-h-[58px] list-none cursor-pointer items-center justify-between text-[15px] font-bold">{item.question}</summary>
                <p className="mt-[-4px] mr-9 mb-[18px] max-w-[650px] text-sm leading-[1.6] text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
