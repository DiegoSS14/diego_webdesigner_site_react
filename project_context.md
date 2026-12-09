# Project Specification: Diego — Web Designer (Landing Page MVP)

> **Document Purpose:** Este documento serve como a **Fonte Única de Verdade (Single Source of Truth)** e contexto arquitetural do projeto. Ele deve ser consumido por modelos de IA de design e desenvolvimento como especificação base (Spec-Driven Development) para manter consistência visual, semântica, de copywriting e técnica.

---

## 1. Project Overview & Identity

* **Brand / Identity:** **Diego** *(Sans-serif limpa)* + tag/subtítulo **Web Designer** *(Serif em itálico, estilo editorial, remetendo à estética da referência visual).*
* **Project Type:** Landing Page de Conversão / Portfólio Comercial (MVP).
* **Core Objective:** Vender serviços de criação de sites institucionais e landing pages de alta conversão para empresas e profissionais autônomos.
* **Primary Conversion Action:** Clique no CTA principal direcionando para o WhatsApp (com mensagem pré-preenchida) ou envio de lead via formulário sem backend.
* **Traffic & Acquisition Context:** O site receberá tráfego pago (Meta Ads / Google Ads) e orgânico (SEO). Portanto, a primeira dobra deve ter alinhamento imediato com a dor do cliente, carregamento ultrarrápido e design *Mobile-First*.

---

## 2. Target Audience & Value Proposition

### Target Audience (ICP)
1. **Profissionais Autônomos e Liberais:** Médicos, dentistas, advogados, psicólogos, arquitetos, corretores de imóveis e consultores que dependem apenas de redes sociais/indicações e precisam de autoridade no Google.
2. **Pequenas e Médias Empresas (PMEs) / Negócios Locais:** Clínicas, escritórios, prestadores de serviços e comércios que possuem sites desatualizados ou não convertem visitantes mobile em contatos no WhatsApp.

### Core Value Proposition
Entregar sites e landing pages estratégicas, rápidas, otimizadas para celular e preparadas para o Google, eliminando a burocracia técnica e focando em transformar visitantes em oportunidades reais de venda.

---

## 3. Design System & Visual Direction (UI/UX Specs)

* **Aesthetic Reference:** Minimalismo editorial e moderno (inspirado na referência anexa).
* **Theme:** **Light Mode como padrão** (fundo off-white/cinza muito suave `#F8F8F8` ou `#FAFAFA`, cards brancos `#FFFFFF` com bordas sutis `#EAEAEA` e sombras suaves) para transmitir transparência e confiança corporativa. *(Opcional: suporte a Dark Mode `#0D0D0D` com cards `#141414` via toggle).*
* **Typography Pairing:**
  * **Primary / UI / Headings:** Sans-serif geométrica ou neo-grotesca limpa (ex: `Inter`, `Plus Jakarta Sans` ou `DM Sans`).
  * **Accent / Editorial Highlight:** Serifada clássica em itálico para palavras-chave de destaque e para a tag *"Web Designer"* (ex: `Instrument Serif`, `Playfair Display` ou `Newsreader`).
* **Component Styling:**
  * **Buttons & Badges:** Formato pílula (`border-radius: 9999px`), alto contraste no CTA principal (preto `#111111` com texto branco no Light Mode, ou destaque sutil com ícone do WhatsApp).
  * **Cards:** Bordas arredondadas (`border-radius: 16px` a `24px`), espaçamento interno generoso (respiro visual) e hierarquia tipográfica clara.
* **Responsiveness:** **Mobile-First obrigatório.** Mais de 80% do tráfego virá de dispositivos móveis (Instagram/Google Mobile). Todos os CTAs devem ser facilmente alcançáveis com o polegar.

---

## 4. Information Architecture & Copywriting (Approved Content)

A página deve ser estruturada em **6 seções objetivas** (Single Page):

### Section 1: Floating Header (Navegação)
* **Layout:** Barra flutuante estilo pílula centralizada no topo.
* **Elements:**
  * Logo/Marca: **Diego** `Web Designer`
  * Links de âncora (ocultos ou simplificados no mobile): `Projetos`, `Como funciona`
  * CTA Header (pílula preta): `Orçamento`

### Section 2: Hero Section (Primeira Dobra)
* **Badge superior (opcional):** `● Disponível para novos projetos`
* **Headline (H1):**
  > Sites e Landing Pages que **transformam cliques em clientes.**
  *(Nota de design: aplicar a fonte serifada em itálico na expressão "transformam cliques em clientes")*
* **Subheadline:**
  > Desenvolvo páginas rápidas, modernas e pensadas para o celular, prontas para receber tráfego do Google e Instagram e gerar contatos diretos no seu WhatsApp.
* **Primary CTA:** `Solicitar orçamento no WhatsApp` (Ícone WhatsApp + link `wa.me`)
* **Secondary CTA:** `Ver projetos` (Scroll suave para a seção de portfólio)

### Section 3: Value Pillars / Solutions (Por que ter um site profissional?)
* **Section Title (H2):** Estrutura pensada para **gerar resultados**
* **Layout:** Grid de 3 cards minimalistas (1 coluna no mobile, 3 colunas no desktop).
  * **Card 01 — Foco em Conversão:** Textos persuasivos e botões estratégicos desenhados para conduzir o visitante até o pedido de orçamento.
  * **Card 02 — 100% Mobile-First:** Experiência fluida e leitura perfeita na tela do celular, onde está a maior parte do seu público.
  * **Card 03 — Velocidade e SEO:** Código limpo, carregamento instantâneo e estrutura otimizada para sua empresa ser encontrada no Google.

### Section 4: Portfolio / Selected Work (Projetos Conceituais e Reais)
* **Section Title (H2):** Projetos em **destaque**
* **Section Subtitle:** Exemplos de páginas criadas com foco em autoridade, clareza e captação de clientes.
* **Layout:** Cards de projeto contendo Mockup/Preview visual, Tag de Nicho, Título, Descrição do objetivo e link/botão de visualização.
* **Initial Portfolio Items (3 Projetos Estratégicos):**
  1. **Clínica Odontológica Lumina** *(Tag: Saúde & Estética)*
     * *Objetivo:* Landing page de alta conversão para agendamento de avaliações de implantes e lentes de contato dental via WhatsApp.
  2. **Almeida & Vasconcelos Advocacia** *(Tag: Jurídico / Corporativo)*
     * *Objetivo:* Site institucional minimalista focado em transmitir autoridade, credibilidade e facilitar o contato para consultoria empresarial.
  3. **Studio Forma — Arquitetura & Interiores** *(Tag: Arquitetura / Autônomos)*
     * *Objetivo:* Portfólio digital rápido e visual para apresentação de projetos residenciais e captação de leads qualificados.

### Section 5: Process (Como Funciona — Quebra de Objeções)
* **Section Title (H2):** Do zero ao ar em **3 passos simples**
* **Layout:** 3 etapas numeradas (`01`, `02`, `03`) com visual limpo.
  * **01. Alinhamento Rápido:** Conversamos pelo WhatsApp para entender seu negócio, seu público e o objetivo da página.
  * **02. Design & Estrutura:** Crio o layout moderno, organizo os textos focados em venda e envio para sua aprovação.
  * **03. Publicação & Suporte:** Com tudo aprovado, publico seu site com domínio próprio, certificado de segurança e pronto para receber tráfego.

### Section 6: Final CTA & Contact (Fechamento)
* **Section Title (H2):** Pronto para **profissionalizar** sua presença online?
* **Subtitle:** Pare de perder clientes por não ter uma página profissional. Me chame no WhatsApp e vamos conversar sobre o seu projeto.
* **Primary CTA:** `Conversar no WhatsApp`
* **Secondary Contact (Serverless Form):** Formulário enxuto (Nome, WhatsApp/E-mail, Tipo de Projeto: *Landing Page* ou *Site Institucional*) integrado via serviço sem backend (ex: Web3Forms ou Formspree) para leads que preferem deixar contato.
* **Footer:** `Diego | Web Designer © 2026` + Links sociais (Instagram / LinkedIn) + Localização opcional para SEO local.

---

## 5. Technical & SEO Specifications

### SEO Requirements
* **Semantic HTML5:** Uso estrito de tags semânticas (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`).
* **Heading Hierarchy:** Apenas **um `<h1>`** na Hero Section; seções subsequentes utilizando `<h2>` e títulos de cards utilizando `<h3>`.
* **Meta Tags:**
  * `<title>`: `Diego | Web Designer — Criação de Sites e Landing Pages`
  * `<meta name="description">`: `Criação de sites profissionais e landing pages de alta conversão para empresas e autônomos. Design moderno, rápido, mobile-first e otimizado para o Google.`
* **Performance:** Imagens otimizadas em formato `.webp`, carregamento *lazy-loading* abaixo da primeira dobra e ausência de bibliotecas pesadas desnecessárias.

### Conversion & Integration Specs (No-Backend MVP)
* **WhatsApp Deep Link:**
  `https://wa.me/55SEUNUMERO?text=Ol%C3%A1%20Diego!%20Vim%20pelo%20seu%20site%20e%20gostaria%20de%20um%20or%C3%A7amento%20para%20criar%20uma%20p%C3%A1gina.`
* **Form Handling:** Utilizar endpoint serverless (`Web3Forms` ou `Formspree`) via `fetch` ou `action` nativo, exibindo estado de sucesso inline sem recarregar a página.
* **Analytics Ready:** Estrutura preparada para inserção de script do Google Tag Manager (GTM) no `<head>` para rastreamento de cliques nos botões de WhatsApp (eventos de conversão para Google Ads e Meta Ads).

---

## 6. Out of Scope (MVP Boundaries)
Para manter a agilidade de entrega e foco em conversão, este MVP **não** contempla:
* Painel administrativo (CMS) ou banco de dados próprio.
* Blog com múltiplos artigos nesta primeira versão.
* Área de login de clientes ou sistema de pagamentos integrado.