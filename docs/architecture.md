# Arquitetura

Última atualização: 2026-12-10

## Visão geral

O projeto é uma aplicação Next.js de página única e é renderizado pelo App Router.
A árvore em `src/app` contém o layout global e a página inicial; os blocos visuais ficam
em componentes reutilizáveis e os dados editoriais em módulos de biblioteca.

Não há banco de dados, autenticação, CMS ou backend próprio. Integrações são realizadas
por variáveis públicas e chamadas HTTP diretamente do navegador.

## Stack

- Next.js 16.5.1 com App Router.
- React e React DOM 19.3.1.
- TypeScript 5 em modo estrito.
- Tailwind CSS 4.3.3 com `@tailwindcss/turbopack`.
- Google Fonts via `next/font` no layout: Geist e Geist Mono.

A configuração Next.js habilita componentes em cache, prefetch parcial e o pacote
Turbopack com processamento de CSS. Os aliases usam `@/*` apontando para `src/*`.

## Estrutura

```text
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    contact-form.tsx
    contact-section.tsx
    hero-section.tsx
    portfolio-section.tsx
    process-section.tsx
    site-footer.tsx
    site-header.tsx
    value-proposition.tsx
  lib/
    contact.ts
    content.ts
```

`page.tsx` compõe a página: cabeçalho, hero, proposta de valor, portfólio, processo,
contato e rodapé. `layout.tsx` define metadados, idioma, estilos globais e scripts
analíticos.

## Dados e estado

`src/lib/content.ts` concentra serviços, pilares de valor, projetos demonstrativos,
etapas do processo e perguntas frequentes. Os projetos possuem o estado `demonstrative:
true` e não contém URLs de imagem ou projeto.

`src/lib/contact.ts` valida o número público de WhatsApp e gera links com mensagens
contextualizadas. Quando o número está ausente ou inválido, os componentes substituem
os CTAs por estados não clicáveis. A configuração do endpoint também é consultada por
esse módulo.

O `ContactForm` mantém apenas estado local: idle, sending, success ou error. Ele valida
os campos obrigatórios, envia JSON por `fetch`, aplica timeout de 15 segundos e permite
reutilizar o WhatsApp em caso de falha.

## Composição da página

- `SiteHeader`: marca, navegação por âncoras e CTA de WhatsApp.
- `HeroSection`: título único, descrição, CTA primário e CTA secundário.
- `ValueProposition`: pilares de benefício e os dois tipos de serviço.
- `PortfolioSection`: cards demonstrativos e CTA contextual.
- `ProcessSection`: três etapas e FAQ com elementos `details`.
- `ContactSection`: CTA de fechamento e formulário.
- `SiteFooter`: redes sociais e localização opcionais.

## Integrações externas

O WhatsApp é configurado por `NEXT_PUBLIC_WHATSAPP_NUMBER`. O número com DDD pode ser
informado sem `55`; o módulo o normaliza e exige o formato brasileiro válido.

O formulário usa `NEXT_PUBLIC_FORM_ENDPOINT` e envia JSON com nome, contato, projeto e
contexto. O endpoint não é implementado neste repositório e nenhuma resposta além do
status HTTP positivo é usada.

Google Tag Manager é opcional via `NEXT_PUBLIC_GTM_ID`. Quando configurado, o layout
carrega a tag e um script registra eventos `cta_click` para elementos `data-cta`.

As URLs de Instagram, LinkedIn e Dribbble e o texto de localização são opcionais pelas
variáveis `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_LINKEDIN_URL`,
`NEXT_PUBLIC_DRIBBBLE_URL` e `NEXT_PUBLIC_LOCATION`.

## Estilos e acessibilidade

Os estilos principais estão em `src/app/globals.css` e usam variáveis Tailwind do tema.
A interface segue layout mobile-first, navegação simples, foco visível, áreas de toque
amplas e hierarquia semântica com um único H1.

Os detalhes visuais, paleta, tipografia e espaçamentos estão documentados em
[DESIGN.md](DESIGN.md).

## Scripts e validação

- `npm run dev` inicia o ambiente Next.js.
- `npm run build` gera o build de produção.
- `npm start` executa o build.
- `npm run lint` executa `tsc --noEmit`.
- `npm test` apenas confirma que não há suíte automatizada configurada.

Não há testes automatizados ou suíte de integração neste estado do projeto.
