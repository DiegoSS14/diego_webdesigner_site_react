# Decisões de planejamento — Diego | Web Designer

**Fonte**: [docs/prd/diego-web-designer.md](../../docs/prd/diego-web-designer.md), [docs/DESIGN.md](../../docs/DESIGN.md) e `project_context.md`.

O PRD não contém IDs `REQ-XXX`; `plan.md` cria IDs de rastreabilidade a partir das regras, critérios de aceite e specs. Essa identificação é auxiliar e não altera o PRD.

## Decisão: base da aplicação

- **Decisão**: Next.js com TypeScript, App Router e diretório `src/`.
- **Racional**: Next.js/TypeScript é a stack confirmada no PRD; o repositório não tem aplicação existente para preservar. App Router com `src/` oferece organização direta para uma landing page e seus metadados.
- **Alternativas consideradas**: HTML isolado ou outra stack. Rejeitadas por divergirem da decisão já confirmada.

## Decisão: estilo e dependências visuais

- **Decisão**: CSS global para tokens e estilos base, CSS Modules por componente, sem biblioteca visual/animação adicional.
- **Racional**: O design system já define tokens, formas, tipografia, responsividade e movimento; CSS nativo atende à página sem impor dependência desnecessária e favorece o requisito de desempenho.
- **Alternativas consideradas**: Tailwind, biblioteca de componentes e biblioteca de animação. Não são necessárias para os fluxos definidos e não foram escolhidas no PRD.

## Decisão: conteúdo e portfólio

- **Decisão**: conteúdo inicial em estruturas TypeScript estáticas; projetos começam como demonstrativos/conceituais. Imagens e URLs só entram após aprovação.
- **Racional**: O escopo exclui CMS e o PRD proíbe sugerir clientes, cases ou resultados não confirmados.
- **Alternativas consideradas**: CMS ou projetos apresentados como trabalhos reais. Ambos contrariariam o escopo/regras do PRD.

## Decisão: fornecedor de formulário

- **Decisão**: manter o contrato de implementação independente do fornecedor até que Diego selecione e configure Web3Forms, Formspree ou outra opção aprovada. A escolha e confirmação do destinatário são pré-requisitos para ativar o envio em produção.
- **Racional**: O PRD explicitamente não escolhe fornecedor nem destino. Essa escolha tem implicações de privacidade, recebimento de leads e configuração que dependem do responsável pelo projeto; não é seguro inventar conta, destinatário ou endpoint.
- **Alternativas consideradas**: escolher um fornecedor por conta própria ou criar backend próprio. A primeira inventaria uma decisão operacional; a segunda viola o escopo sem backend.
- **Estado**: bloqueador de publicação; não bloqueia implementação do formulário, dos estados ou das mensagens de erro.

## Decisão: configurações comerciais

- **Decisão**: não inserir telefone, status de disponibilidade, endereço, redes sociais, GTM ID, preços, prazos, suporte ou condições sem confirmação. Configurações ausentes devem ser explícitas e nunca produzir um link ou envio falsamente bem-sucedido.
- **Racional**: Regras 2, 5 e 7 do PRD e pendências de publicação da seção 15.
- **Estado**: número de WhatsApp e mensagens, conteúdos/autorizações do portfólio, FAQ e dados de rodapé precisam de confirmação antes da publicação; GTM é opcional.

## Divergência entre documentos de contexto

O PRD mais recente refina o conteúdo anterior de `project_context.md`: fixa a stack Next.js/TypeScript, proíbe tema escuro com alternância manual e acrescenta salvaguardas para projetos demonstrativos, afirmações comerciais e dados não confirmados. Para implementação, prevalecem o PRD e `docs/DESIGN.md`; o contexto anterior é usado apenas onde não houver conflito.

`docs/DESIGN.md` referencia arquivos sticker-sheet HTML em `components/`, mas esses arquivos não existem no workspace atual. Isso não bloqueia o planejamento: o próprio documento contém tokens e especificações suficientes para implementar os componentes previstos, sem depender de markup ausente.

O design também especifica uma superfície escura controlada na seção final de conversão. Isso é compatível com a exclusão de um toggle de tema escuro no PRD; o plano mantém o bloco visual escuro, sem alternância de tema.
