# Plano de Implementação: Diego | Web Designer — Site MVP

**Data**: 2026-12-09 | **Spec**: [docs/prd/diego-web-designer.md](../../docs/prd/diego-web-designer.md) | **Design**: [docs/DESIGN.md](../../docs/DESIGN.md)

## Resumo

Implementar uma landing page comercial de página única com Next.js e TypeScript, conforme stack confirmada no PRD. A página terá seis blocos — navegação, hero, proposta de valor/serviços, projetos demonstrativos, processo com FAQ e fechamento/contato — e será mobile-first, sem backend próprio. O WhatsApp é o caminho prioritário; o formulário usará um serviço externo, com estados de envio, sucesso e erro que reflitam a resposta real do serviço.

Como o PRD não contém identificadores `REQ-XXX`, este plano cria `REQ-001` a `REQ-020` como IDs de rastreabilidade derivados dos requisitos, regras, critérios de aceite e specs funcionais do documento. Eles não alteram a fonte da verdade nem substituem as specs.

## Contexto técnico

**Linguagem/versão**: TypeScript; versão de Node.js a fixar conforme a versão estável suportada pelo Next.js escolhido no scaffolding.  
**Framework**: Next.js com App Router e React; stack de alto nível confirmada pelo PRD.  
**Estilização**: CSS global para tokens e estilos base, com CSS Modules por componente. Decisão de implementação deste plano: evita dependência visual adicional e permite aplicar diretamente o sistema de design.  
**Parâmetros visuais**: Plus Jakarta Sans para UI e títulos, Playfair Display itálico para destaques editoriais, Sometype Mono para números/metadados; base clara `#F7F3F2`, cards `#FFFFFF`, tinta `#1B1B1E`, fechamento escuro controlado `#141313` e indicador verde somente para disponibilidade confirmada. Layout fluido mobile-first com gutters de `20px`, grid desktop centralizado até `1024–1152px`, ritmo de seção de `48–80px`, botões pill e cards com raio `16–24px`, conforme `docs/DESIGN.md`.  
**Armazenamento**: Nenhum banco de dados próprio. Conteúdo inicial estático e editável no código.  
**Integrações**: WhatsApp por deep link; formulário por fornecedor externo ainda a selecionar/configurar; analytics apenas preparado para GTM opcional.  
**Plataforma**: Web responsiva, conteúdo indexável, hospedagem compatível com Next.js. Provedor de hospedagem não especificado.  
**Desempenho**: Priorizar primeira dobra, imagens WebP otimizadas e carregamento tardio de imagens abaixo dela; evitar bibliotecas pesadas. O PRD não define orçamento numérico de performance.  
**Restrições**: Sem CMS, banco de dados, blog, login, pagamento ou backend próprio; não publicar contato, preço, prazo, endereço, rede social, links, imagens, trabalhos ou resultados não confirmados.

## Verificação de princípios

Não foi encontrado `constitution.md`. A verificação abaixo usa as restrições explícitas do PRD e o sistema de design como princípios do projeto.

| Princípio/limite | Resultado | Aplicação no plano |
|---|---|---|
| MVP sem backend ou banco próprio | PASSA | Formulário encaminhado por serviço externo; conteúdo estático; sem persistência de leads própria. |
| Conversão prioritária por WhatsApp | PASSA | CTAs contextuais em pontos relevantes; número real exigido antes de ativar/publicar o destino. |
| Conteúdo comercial verificável | PASSA | Sem promessas, métricas, preço, prazo ou condições não confirmadas; projetos provisórios são claramente conceituais. |
| Mobile-first, semântica, SEO e desempenho | PASSA | Componentes semânticos, um H1, metadados definidos, imagens otimizadas e validação em mobile/desktop. |
| Fidelidade ao design aprovado | PASSA | Modo claro, paleta, tipografia editorial, cards, CTAs, espaçamento e movimento reduzido conforme `docs/DESIGN.md`. |

## Diretrizes aplicadas

- **Diretriz de migração Next.js/TypeScript**: nenhuma diretriz correspondente foi encontrada entre as skills disponíveis no projeto; não é uma migração.
- **Direção de implementação visual**: seguir os tokens, tipografia, responsividade, voz e movimento reduzido documentados em `docs/DESIGN.md`.
- Não adotar biblioteca de componentes, animação ou ícones sem necessidade comprovada; nenhum requisito do MVP depende delas.

## Decisões e pendências de planejamento

1. **Estrutura Next.js**: usar App Router e `src/`, em linha com o scaffolding atual do Next.js. O repositório não contém aplicação nem convenção anterior a preservar.
2. **Estilos**: CSS global + CSS Modules; manter tokens em variáveis CSS. Não adicionar Tailwind ou biblioteca de UI neste MVP.
3. **Conteúdo**: manter dados estáticos em módulo TypeScript simples, com campos explícitos para estado demonstrativo, material e URL aprovados. Não simular CMS ou criar camada de dados genérica.
4. **WhatsApp**: obter o número comercial real antes de habilitar o link. Centralizar montagem/encoding das mensagens contextuais. Número ausente ou inválido não pode resultar em link de exemplo; é bloqueador de publicação, não de construção da página.
5. **Formulário**: fornecedor ainda não escolhido. A seleção/configuração e o destino de recebimento devem ser confirmados antes da publicação. Implementar apenas o contrato mínimo do formulário e não alegar sucesso antes da confirmação positiva do endpoint. Não colocar segredos privados em variáveis `NEXT_PUBLIC_*`.
6. **Analytics**: implementar pontos de evento sem exigir GTM; carregar tag somente quando um ID real for fornecido e aprovado. Sem ID, a página deve funcionar normalmente.
7. **Portfólio**: até aprovação expressa, os três cartões continuam identificados como demonstrativos/conceituais; usar composições conceituais próprias ou omitir imagem, e não oferecer link de visualização fictício.
8. **FAQ**: respostas específicas sobre preço, prazo, materiais, manutenção, suporte, domínio e hospedagem só entram após confirmação. Enquanto isso, orientar que os detalhes serão definidos no orçamento.

## Fases de implementação

### Fase 1 — Setup

#### Item 1.1 — Inicializar a aplicação Next.js com TypeScript
- **Requisitos**: REQ-018
- **Entradas de design**: PRD, seções 10–11.
- **Descrição**: Criar a aplicação inexistente com App Router, `src/`, scripts de lint/build e alias de imports. Manter as dependências no mínimo necessário. Registrar versões e comandos de execução no `package.json`; não remover nem reescrever documentação existente.

### Fase 2 — Fundamentos compartilhados

#### Item 2.1 — Definir estrutura de página, tokens e acessibilidade base
- **Requisitos**: REQ-002, REQ-013, REQ-018, REQ-019, REQ-020
- **Entradas de design**: `docs/DESIGN.md`; PRD, requisitos globais e specs 01–04.
- **Descrição**: Criar o layout raiz, estilos base, tokens de cor, tipografia, espaçamento, formas e foco. Preparar composição semântica `<header>`, `<main>`, `<section>`, `<article>` e `<footer>`, sem fixar conteúdo de seção em um componente monolítico. Respeitar `prefers-reduced-motion` e garantir que movimentos não sejam necessários para compreender ou usar a página.

#### Item 2.2 — Centralizar conteúdo aprovado e utilitários de contato
- **Requisitos**: REQ-005, REQ-006, REQ-009, REQ-016, REQ-017
- **Entradas de design**: PRD, regras 2–8 e specs 01, 02 e 04; `docs/DESIGN.md`.
- **Descrição**: Criar tipos e dados estáticos em `src/lib/content.ts` para serviços, exemplos, etapas e FAQ. Criar utilitário em `src/lib/contact.ts` para ler configurações, validar disponibilidade do número e montar deep links com mensagens contextuais codificadas. Valores não confirmados devem permanecer vazios/omitidos; não incluir números, links ou afirmações fictícias.

### Fase 3 — US1: Identidade, navegação e primeira dobra (prioridade P1)

#### Item 3.1 — Construir navegação e hero
- **Requisitos**: REQ-001, REQ-002, REQ-013, REQ-017, REQ-019, REQ-020
- **Entradas de design**: Spec 01 e critérios de aceite; `docs/DESIGN.md`.
- **Descrição**: Implementar marca, navegação para projetos/processo, CTA de orçamento e hero com conteúdo aprovado. Preservar a prioridade da ação de contato, contraste tipográfico editorial, título único H1 e adaptação mobile. Exibir badge de disponibilidade apenas após confirmação do status.

#### Item 3.2 — Implementar links WhatsApp e âncoras do cabeçalho/hero
- **Requisitos**: REQ-001, REQ-002, REQ-009
- **Entradas de design**: Spec 01, fluxo 1 e regra 2.
- **Descrição**: Ligar os CTAs ao número confirmado por configuração, com mensagens apropriadas ao contexto. O botão “Ver projetos” deve navegar até a seção existente. Se número ou âncora necessária não estiver disponível, não apresentar destino de exemplo nem link quebrado; deixar pendência explícita para publicação.

### Fase 4 — US2: Oferta, serviços e projetos (prioridade P1)

#### Item 4.1 — Apresentar proposta de valor, pilares e tipos de serviço
- **Requisitos**: REQ-003, REQ-004, REQ-017, REQ-019
- **Entradas de design**: Spec 02 e conteúdo aprovado no PRD e `project_context.md`; `docs/DESIGN.md`.
- **Descrição**: Criar seção de proposta de valor com três benefícios escaneáveis e explicar separadamente Landing Page e Site Institucional. Enquadrar conversão, mobile e SEO como foco/preparação do serviço, nunca como resultado garantido.

#### Item 4.2 — Exibir os três exemplos de portfólio em estado demonstrativo
- **Requisitos**: REQ-005, REQ-006, REQ-009, REQ-017, REQ-019
- **Entradas de design**: Spec 02, dados iniciais e regras de autorização.
- **Descrição**: Implementar cards para Clínica Odontológica Lumina, Almeida & Vasconcelos Advocacia e Studio Forma — Arquitetura & Interiores, com segmento, objetivo e indicação visível de conteúdo demonstrativo/conceitual enquanto não houver autorização. Só usar preview e link real após aprovação. Incluir CTA contextual de projeto semelhante apontando ao WhatsApp configurado.

### Fase 5 — US3: Processo e FAQ (prioridade P1)

#### Item 5.1 — Explicar as etapas e responder às objeções frequentes
- **Requisitos**: REQ-007, REQ-008, REQ-017, REQ-019, REQ-020
- **Entradas de design**: Spec 03 e regras de conteúdo comercial; `docs/DESIGN.md`.
- **Descrição**: Mostrar as três etapas na ordem aprovada e deixar explícito que a publicação depende da aprovação do projeto e das condições acordadas. Integrar FAQ curto na mesma seção, abordando prazo, materiais, manutenção e investimento sem inventar condições. Se expansível, usar controles semânticos operáveis por teclado e com estado acessível.

### Fase 6 — US4: Fechamento e captação de contato (prioridade P1)

#### Item 6.1 — Implementar CTA final e rodapé com informações confirmadas
- **Requisitos**: REQ-009, REQ-016, REQ-017, REQ-019
- **Entradas de design**: Spec 04, regras 2 e 7; `docs/DESIGN.md`.
- **Descrição**: Criar fechamento com CTA prioritário para WhatsApp, usando o bloco de superfície escura controlada previsto no design system (sem implementar alternância de tema), e rodapé com identidade/ano. Só renderizar redes sociais e localização quando os dados forem fornecidos e aprovados. Não publicar contato de exemplo.

#### Item 6.2 — Implementar formulário externo com validação e estados confiáveis
- **Requisitos**: REQ-010, REQ-011, REQ-012, REQ-018, REQ-020
- **Entradas de design**: Spec 04, fluxo 2, estados, validações e critérios de aceite.
- **Descrição**: Criar formulário com nome, pelo menos um canal de retorno (WhatsApp ou e-mail), tipo de projeto obrigatório e contexto opcional. Informar finalidade de uso dos dados antes do envio e não solicitar dados sensíveis. Validar entradas, impedir duplicidade durante envio, preservar os dados em falha quando possível e mostrar sucesso apenas após confirmação do serviço. Ausência de endpoint, timeout ou erro devem produzir mensagem clara e alternativa por WhatsApp; sem endpoint configurado, não fingir envio.

### Fase 7 — Finalização e validação transversal

#### Item 7.1 — Completar SEO, imagens, instrumentação opcional e revisão de qualidade
- **Requisitos**: REQ-002, REQ-006, REQ-013, REQ-014, REQ-015, REQ-017, REQ-018, REQ-019, REQ-020
- **Entradas de design**: requisitos globais do PRD, critérios de aceite gerais, `docs/DESIGN.md`.
- **Descrição**: Definir título e descrição exatos do PRD via metadata do Next.js; conferir semântica e um H1. Preparar imagens aprovadas em WebP com dimensões adequadas e lazy loading abaixo da primeira dobra. Instrumentar eventos de clique sem dependência de uma conta GTM e carregar o script somente se configurado. Revisar visual e navegação em larguras mobile/desktop, contraste, foco, overflow horizontal, links, mensagens e ausência de afirmações não confirmadas; executar lint e build de produção.

## Estrutura de projeto prevista

```text
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    site-header.tsx
    site-header.module.css
    hero-section.tsx
    hero-section.module.css
    value-proposition.tsx
    value-proposition.module.css
    portfolio-section.tsx
    portfolio-section.module.css
    process-section.tsx
    process-section.module.css
    contact-section.tsx
    contact-section.module.css
    contact-form.tsx
    contact-form.module.css
    site-footer.tsx
    site-footer.module.css
  lib/
    content.ts
    contact.ts
public/
  images/
    portfolio/
.env.example
```

Os nomes dos arquivos são a organização-alvo para uma aplicação ainda não inicializada. Componentes adicionais só devem ser criados quando necessários para separar comportamento ou estilos; não há necessidade de criar API route, banco, camada de serviço própria ou pasta de testes neste MVP.

## Estratégia de validação

**Tipo de aplicação**: página web de conteúdo renderizada pelo Next.js.  
**Jornadas críticas**:

1. Visitante móvel entende marca/serviços na primeira dobra e usa o CTA WhatsApp ou acessa projetos.
2. Visitante identifica os dois tipos de serviço e entende que os exemplos são demonstrativos, sem cases ou links fictícios.
3. Visitante consulta as etapas/FAQ e não recebe preço, prazo ou condição não confirmados.
4. Visitante envia formulário válido e vê sucesso somente com confirmação do serviço; em falha ou ausência de configuração, vê erro e alternativa de WhatsApp.

**Verificações**: `npm run lint`, `npm run build`, inspeção visual em larguras móveis e desktop, navegação por teclado, verificação do H1/metadados/âncoras, checagem de imagens e análise manual dos estados do formulário. Testar envio real apenas com endpoint de teste/configuração aprovada do fornecedor; não usar dados pessoais reais como fixture.

**Critério de aprovação**: requisitos mapeados sem lacunas; build e lint aprovados; quatro jornadas críticas exercitáveis; nenhuma rolagem horizontal causada pelo layout; CTAs e formulários não exibem sucessos ou destinos fictícios; configurações comerciais ausentes permanecem explicitamente bloqueadas para publicação.

**Pendências de publicação**: confirmar número de WhatsApp e mensagens; selecionar/configurar fornecedor e destino do formulário; revisar aviso de uso dos dados; aprovar conteúdo, imagens e URLs do portfólio; validar FAQ/condições comerciais; confirmar redes sociais/localização e ID GTM, caso desejados.

## Plano de tarefas

### Fase 1 — Setup

- [ ] T001 [Plan:1.1] Inicializar a aplicação Next.js com TypeScript, App Router, diretório `src/`, alias `@/*` e scripts de lint/build nos arquivos de configuração e `package.json`.

### Fase 2 — Fundamentos compartilhados

- [ ] T002 [P] [Plan:2.1] Criar `src/app/layout.tsx` e `src/app/globals.css` com estrutura semântica raiz, fontes/tokens do design system, estilos de foco e suporte a movimento reduzido.
- [ ] T003 [P] [Plan:2.2] Criar `src/lib/content.ts` com tipos e conteúdo estático inicial para serviços, benefícios, projetos demonstrativos, etapas e FAQ; não inserir dados comerciais não confirmados.
- [ ] T004 [Plan:2.2] Criar `src/lib/contact.ts` para validar a disponibilidade de configurações e gerar links WhatsApp com mensagem contextual codificada, sem destino fictício.

### Fase 3 — US1: Identidade, navegação e primeira dobra

- [ ] T005 [US1] [Plan:3.1] Implementar marca, navegação âncora e CTA do cabeçalho em `src/components/site-header.tsx` e `src/components/site-header.module.css`, com simplificação responsiva sem ocultar a ação principal.
- [ ] T006 [US1] [Plan:3.1] Implementar headline, texto aprovado, badge condicional e CTAs do hero em `src/components/hero-section.tsx` e `src/components/hero-section.module.css`, mantendo apenas um H1 e hierarquia de conteúdo adequada.
- [ ] T007 [US1] [Plan:3.2] Conectar CTA de orçamento e link “Ver projetos” em `src/components/hero-section.tsx` e `src/components/site-header.tsx`; ocultar/desabilitar destinos não configurados de modo explícito e acessível.

### Fase 4 — US2: Oferta, serviços e projetos

- [ ] T008 [US2] [Plan:4.1] Implementar seção de proposta de valor, três pilares e explicação de Landing Page/Site Institucional em `src/components/value-proposition.tsx` e `src/components/value-proposition.module.css`.
- [ ] T009 [US2] [Plan:4.2] Implementar cards dos três exemplos com tags, objetivos e estado demonstrativo explícito em `src/components/portfolio-section.tsx` e `src/components/portfolio-section.module.css`.
- [ ] T010 [US2] [Plan:4.2] Adicionar ao modelo de conteúdo e à renderização do portfólio o controle de aprovação de imagem/URL; omitir previews e links sem autorização em `src/lib/content.ts` e `src/components/portfolio-section.tsx`.
- [ ] T011 [US2] [Plan:4.2] Ligar CTA “projeto semelhante” a mensagem contextual de WhatsApp em `src/components/portfolio-section.tsx`, sem prometer resultado ou expor número de exemplo.

### Fase 5 — US3: Processo e FAQ

- [ ] T012 [US3] [Plan:5.1] Implementar as três etapas em ordem e a dependência de aprovação antes da publicação em `src/components/process-section.tsx` e `src/components/process-section.module.css`.
- [ ] T013 [US3] [Plan:5.1] Implementar FAQ compacto na mesma seção em `src/components/process-section.tsx`, sem prazo/preço/condição comercial inventados e com controles acessíveis por teclado se expansíveis.
- [ ] T014 [US3] [Plan:5.1] Revisar respostas e rótulos de CTA de acordo com o conteúdo aprovado em `src/lib/content.ts`, deixando perguntas sem resposta confirmada direcionarem ao orçamento.

### Fase 6 — US4: Fechamento e captação

- [ ] T015 [US4] [Plan:6.1] Implementar CTA de fechamento na superfície escura controlada prevista em `docs/DESIGN.md`, sem adicionar alternância de tema, em `src/components/contact-section.tsx` e `src/components/contact-section.module.css`.
- [ ] T016 [US4] [Plan:6.1] Implementar rodapé em `src/components/site-footer.tsx` e `src/components/site-footer.module.css`, incluindo apenas redes sociais e localização quando confirmadas.
- [ ] T017 [US4] [Plan:6.2] Criar formulário acessível com nome, ao menos um canal de contato (WhatsApp ou e-mail), tipo de projeto, contexto opcional, aviso de finalidade e validação local em `src/components/contact-form.tsx` e `src/components/contact-form.module.css`.
- [ ] T018 [US4] [Plan:6.2] Integrar o formulário em `src/components/contact-section.tsx` e implementar envio ao endpoint externo configurado em `src/components/contact-form.tsx`, distinguindo envio/sucesso/erro, bloqueando duplicidade, preservando valores em falha e oferecendo WhatsApp como alternativa.
- [ ] T019 [US4] [Plan:6.2] Documentar somente nomes de configurações públicas necessárias e valores vazios no `.env.example`; manter endpoint/segredos ausentes sem sucesso simulado.

### Fase 7 — Finalização e validação transversal

- [ ] T020 [Plan:7.1] Montar a página com as seis seções e âncoras em `src/app/page.tsx`, verificando ordem, IDs e navegação funcional.
- [ ] T021 [Plan:7.1] Configurar `title` e `description` exatamente conforme o PRD em `src/app/layout.tsx` e conferir semântica/H1.
- [ ] T022 [Plan:7.1] Adicionar imagens de portfólio somente após aprovação, preparar arquivos WebP e atributos de carregamento em `public/images/portfolio/` e `src/components/portfolio-section.tsx`.
- [ ] T023 [Plan:7.1] Implementar eventos de clique preparados para analytics e inclusão condicional de GTM em `src/app/layout.tsx` e nos componentes de CTA, sem exigir ID para funcionamento.
- [ ] T024 [Plan:7.1] Revisar responsividade, contraste, teclado, movimento reduzido, foco, overflow horizontal e estados sem configuração em `src/app/globals.css` e componentes.
- [ ] T025 [Plan:7.1] Executar `npm run lint` e `npm run build`; corrigir falhas diretamente relacionadas e validar manualmente as quatro jornadas críticas antes de liberar publicação.

## Mapeamento de requisitos

| ID | Requisito derivado do PRD | Itens do plano | Evidência de implementação |
|---|---|---|---|
| REQ-001 | Identidade, oferta e ação principal compreensíveis na primeira dobra. | 3.1, 3.2 | `src/components/site-header.tsx`, `src/components/hero-section.tsx` |
| REQ-002 | Página de seis seções, navegação por âncoras e uso responsivo sem overflow horizontal. | 2.1, 3.1, 3.2, 7.1 | `src/app/page.tsx`, componentes de seção, `src/app/globals.css` |
| REQ-003 | Explicar Landing Page e Site Institucional para seus objetivos. | 4.1 | `src/components/value-proposition.tsx`, `src/lib/content.ts` |
| REQ-004 | Apresentar os três pilares de valor sem garantir resultados. | 4.1 | `src/components/value-proposition.tsx` |
| REQ-005 | Exibir os três exemplos como demonstrativos até confirmação/autorização. | 2.2, 4.2 | `src/lib/content.ts`, `src/components/portfolio-section.tsx` |
| REQ-006 | Não usar imagens, cases ou URLs fictícios/não autorizados. | 4.2, 7.1 | `src/lib/content.ts`, `src/components/portfolio-section.tsx`, `public/images/portfolio/` |
| REQ-007 | Explicar as três etapas e a dependência de aprovação antes da publicação. | 5.1 | `src/components/process-section.tsx` |
| REQ-008 | FAQ compacto sem condições inventadas e acessível se expansível. | 5.1 | `src/components/process-section.tsx`, `src/lib/content.ts` |
| REQ-009 | CTAs WhatsApp contextuais usando apenas o número confirmado. | 2.2, 3.2, 4.2, 6.1 | `src/lib/contact.ts`, componentes de CTA |
| REQ-010 | Formulário com campos previstos, validação e tipo de projeto controlado. | 6.2 | `src/components/contact-form.tsx` |
| REQ-011 | Informar finalidade de uso antes do envio e minimizar dados. | 6.2 | `src/components/contact-form.tsx` |
| REQ-012 | Estados reais de envio/sucesso/erro, sem falso sucesso, duplicidade ou perda desnecessária de dados. | 6.2 | `src/components/contact-form.tsx` |
| REQ-013 | HTML semântico, único H1 e metadados de busca definidos no PRD. | 2.1, 3.1, 7.1 | `src/app/layout.tsx`, `src/app/page.tsx`, componentes |
| REQ-014 | Imagens WebP otimizadas, lazy loading abaixo da dobra e poucas dependências. | 1.1, 7.1 | `package.json`, `public/images/portfolio/`, `src/components/portfolio-section.tsx` |
| REQ-015 | Pontos de medição opcionais sem exigir conta/tag de analytics. | 7.1 | `src/app/layout.tsx`, componentes de CTA |
| REQ-016 | Rodapé publica somente redes sociais/localização confirmadas. | 2.2, 6.1 | `src/lib/content.ts`, `src/components/site-footer.tsx` |
| REQ-017 | Não inventar resultados, preço, prazo, suporte ou outras condições comerciais. | 2.2, 3.1, 4.1, 4.2, 5.1, 6.1 | Conteúdo e componentes de todas as seções |
| REQ-018 | Respeitar limites do MVP: sem CMS, DB, blog, login, pagamento ou backend próprio. | 1.1, 2.1, 6.2 | Configuração Next.js, `src/lib/content.ts`, `src/components/contact-form.tsx` |
| REQ-019 | Aplicar modo claro, tipografia, cores, formas e layout do design system. | 2.1, 3.1, 4.1, 4.2, 5.1, 6.1, 7.1 | `src/app/globals.css`, componentes |
| REQ-020 | Controles responsivos, acessíveis por teclado e com estados perceptíveis. | 2.1, 3.1, 5.1, 6.2, 7.1 | `src/app/globals.css`, `src/components/process-section.tsx`, `src/components/contact-form.tsx` |

