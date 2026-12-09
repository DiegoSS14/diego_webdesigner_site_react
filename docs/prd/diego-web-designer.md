# PRD — Diego | Web Designer — Site MVP

> Tipo: PRD inicial · Data: 2026-12-09
> **Status:** Aguardando implementação
>
> <!-- Valores possíveis: "Aguardando implementação" | "Implementada". Atualize para "Implementada" quando todas as specs estiverem concluídas. -->

## 1. Visão geral

Site de página única para apresentar Diego como Web Designer e captar contatos de empresas e profissionais autônomos interessados em sites institucionais ou landing pages. A experiência deve explicar rapidamente o valor do serviço, apresentar exemplos demonstrativos, reduzir dúvidas sobre o processo e oferecer dois caminhos de contato: WhatsApp e formulário leve.

O conteúdo e a experiência são mobile-first, com uma linguagem comercial direta e uma direção visual editorial minimalista. A página deve ser clara e confiável, sem prometer resultados de vendas, posições no Google, prazos ou condições comerciais que ainda não foram definidos.

## 2. Problema que resolve

Pequenas e médias empresas, negócios locais e profissionais autônomos frequentemente dependem apenas de redes sociais ou de sites desatualizados para apresentar seus serviços. Isso dificulta transmitir confiança, explicar a oferta e transformar visitas em conversas comerciais, especialmente em dispositivos móveis.

O MVP oferece um ponto de presença próprio que apresenta os serviços de Diego e facilita o pedido de orçamento, sem exigir uma área administrativa ou um backend próprio.

## 3. Público-alvo

- Profissionais autônomos e liberais — por exemplo, médicos, dentistas, advogados, psicólogos, arquitetos, corretores e consultores — que precisam apresentar seu trabalho com mais autoridade e facilitar novos contatos.
- Pequenas e médias empresas e negócios locais — por exemplo, clínicas, escritórios, prestadores de serviços e comércios — que precisam de uma presença institucional atualizada ou de uma página para uma campanha.

## 4. Objetivo do recorte atual

Publicar uma landing page comercial responsiva que explique o que Diego oferece, para quem, como funciona o trabalho e como solicitar um orçamento. A conversão principal é iniciar uma conversa pelo WhatsApp; o formulário é uma alternativa para quem prefere deixar os dados de contato.

## 5. Funcionalidades

**Essenciais:**

- Apresentar a identidade Diego | Web Designer, a proposta de valor e um CTA de orçamento para WhatsApp.
- Exibir os serviços de Landing Page e Site Institucional dentro da seção de proposta de valor.
- Apresentar três exemplos de projetos editáveis, identificados como demonstrativos até que sejam substituídos por trabalhos reais autorizados.
- Explicar o processo em três passos e responder dúvidas essenciais em um FAQ curto integrado a essa seção.
- Oferecer WhatsApp com mensagem contextualizada e formulário de contato enxuto, com feedback de envio.
- Funcionar em telas móveis e desktop, com conteúdo legível, navegação clara e requisitos básicos de SEO e desempenho.

**Desejáveis:**

- Preparar pontos de medição de cliques nos CTAs para futura configuração de analytics, sem exigir que uma conta ou tag específica exista para a página funcionar.
- Incluir links para redes sociais e localização somente quando Diego fornecer os endereços e confirmar que deseja publicá-los.

## 6. Fora do escopo

- Painel administrativo, CMS, banco de dados próprio, login de clientes ou pagamentos.
- Blog ou publicação frequente de conteúdo.
- Garantia de vendas, quantidade de leads, posicionamento no Google ou prazo fixo de entrega.
- Apresentar os exemplos como clientes, trabalhos concluídos, depoimentos ou resultados comprovados sem confirmação e autorização.
- Definir preços, planos, manutenção recorrente, domínio, hospedagem ou suporte contínuo sem acordo comercial confirmado.
- Tema escuro com alternância manual; o modo claro é o padrão do MVP.

## 7. Regras de negócio

- Regra 1: A ação de conversão prioritária é solicitar orçamento pelo WhatsApp. O formulário é uma alternativa, não um substituto obrigatório.
- Regra 2: Os links de WhatsApp devem usar o número comercial confirmado por Diego e uma mensagem pré-preenchida contextualizada. O número de exemplo presente no contexto não é um destino publicável.
- Regra 3: Os serviços apresentados são Landing Page e Site Institucional; a página não deve sugerir que exista um produto com preço fixo ou contratação automática.
- Regra 4: Os três nomes de projetos do contexto são conteúdo de exemplo sujeito a edição. Até que Diego confirme materiais e autorização, os cards devem ser identificados como demonstrativos/conceituais e não podem sugerir clientes reais ou resultados obtidos.
- Regra 5: Um envio de formulário só pode ser apresentado como concluído após confirmação positiva do serviço de recebimento. Falhas devem ser comunicadas claramente e oferecer o WhatsApp como alternativa.
- Regra 6: O formulário coleta somente dados necessários para responder ao contato. A finalidade do envio deve ser informada ao visitante; não se deve pedir dados sensíveis.
- Regra 7: Informações não fornecidas — como telefone, preços, prazo padrão, endereço, links sociais e manutenção — não podem ser inventadas.
- Regra 8: O conteúdo não deve garantir resultados comerciais nem posições específicas em mecanismos de busca. Deve descrever o objetivo e a preparação do serviço, não assegurar um resultado fora do controle de Diego.

## 8. Fluxos principais

### Fluxo 1 — Solicitar orçamento pelo WhatsApp

1. A pessoa chega à página e identifica que os serviços atendem empresas e profissionais autônomos.
2. Seleciona o CTA de orçamento no cabeçalho, no hero, em um exemplo de projeto ou no fechamento.
3. O sistema abre o WhatsApp com uma mensagem inicial contextualizada.
4. A pessoa revisa ou altera a mensagem e inicia a conversa.

### Fluxo 2 — Enviar contato pelo formulário

1. A pessoa navega até o fechamento e escolhe o formulário.
2. Informa nome, um meio de contato, tipo de projeto e, se desejar, um breve contexto.
3. O sistema valida os campos e envia os dados ao serviço de formulário configurado.
4. Em caso de confirmação, a página informa que o contato foi enviado. Em caso de erro, informa que não foi possível enviar e oferece o WhatsApp.

### Fluxo 3 — Avaliar exemplos e processo

1. A pessoa usa a navegação ou o CTA secundário do hero para chegar aos exemplos.
2. Lê o objetivo de cada projeto demonstrativo e identifica o tipo de serviço relacionado.
3. Consulta o processo e as dúvidas frequentes.
4. Escolhe o CTA de WhatsApp para pedir um projeto semelhante ou tirar dúvidas.

## 9. Critérios de aceite

- O visitante entende, na primeira dobra, quem é Diego, quais serviços oferece e qual ação tomar para solicitar um orçamento.
- Os seis blocos da arquitetura definida estão presentes: navegação, hero, proposta de valor/serviços, projetos, processo com FAQ e fechamento com contatos.
- Cada CTA de WhatsApp abre o destino configurado com uma mensagem adequada ao contexto daquele CTA.
- Os projetos de exemplo não são confundidos com cases reais nem exibem resultados, depoimentos ou links fictícios.
- O formulário aceita os dados previstos, valida campos obrigatórios e distingue visualmente os estados de envio, sucesso e erro.
- Se o serviço de formulário falhar ou ainda não estiver configurado, o visitante recebe uma mensagem explícita e pode continuar pelo WhatsApp.
- A navegação, o conteúdo e os controles permanecem utilizáveis em telas móveis e desktop, sem rolagem horizontal causada pelo layout.
- A página usa títulos semânticos em ordem lógica e um único H1; título e descrição para mecanismos de busca refletem o serviço e o público.
- Imagens fora da primeira dobra são preparadas para carregamento eficiente, e imagens usadas nos exemplos não induzem o visitante a acreditar que são registros de trabalhos reais.
- Nenhum texto publica contato, endereço, perfil social, preço, prazo ou condição comercial não confirmado por Diego.

## 10. Stack

- Next.js e TypeScript, conforme decisão confirmada para o projeto.
- Formulário encaminhado por serviço externo sem backend próprio. O fornecedor ainda não foi escolhido.
- Estrutura de conteúdo semântica e preparada para SEO. A abordagem de estilos e eventuais bibliotecas visuais permanece em aberto para a etapa de implementação.

## 11. Justificativa da stack

Next.js com TypeScript atende à decisão do responsável pelo projeto e oferece uma base adequada para uma página de conteúdo indexável, responsiva e com possibilidade de evolução. O formulário externo mantém o MVP simples, sem banco de dados ou servidor de aplicação próprio. A escolha do fornecedor deve considerar configuração, privacidade, destino dos leads e tratamento explícito de falhas.

## 12. Fases de construção

### Fase 1 — Base de comunicação e presença

Objetivo: Estabelecer identidade, navegação, primeira dobra e requisitos globais de conteúdo, responsividade, SEO e desempenho.

Specs:

- Spec 01 — Identidade, navegação e primeira dobra.

### Fase 2 — Oferta e confiança

Objetivo: Explicar os serviços, demonstrar a proposta de valor sem promessas não comprovadas e reduzir dúvidas sobre a contratação.

Specs:

- Spec 02 — Proposta de valor, serviços e projetos demonstrativos.
- Spec 03 — Processo e dúvidas frequentes.

### Fase 3 — Captação de contatos

Objetivo: Converter visitantes interessados em conversas pelo WhatsApp ou em leads enviados pelo formulário.

Specs:

- Spec 04 — Fechamento, WhatsApp e formulário de contato.

## 13. Specs funcionais detalhadas

### Spec 01 — Identidade, navegação e primeira dobra

- **Fase:** Fase 1 — Base de comunicação e presença.
- **Objetivo (o quê):** Apresentar Diego e a oferta principal com navegação simples e uma primeira dobra que conduza a pessoa ao orçamento ou aos exemplos.
- **Intenção (por quê):** Visitantes vindos de anúncios e buscas precisam reconhecer rapidamente que chegaram a um serviço relevante para seu negócio e entender como avançar, sobretudo em telas móveis.
- **Contexto:** O projeto não possui aplicação implementada. A identidade confirmada é “Diego” com “Web Designer” como assinatura editorial. A direção visual está em [docs/DESIGN.md](../DESIGN.md) e o contexto de produto em [project_context.md](../../project_context.md). A arquitetura é uma página única com seis seções.
- **Atores:** Visitante potencial cliente; Diego, responsável pelo conteúdo e destino comercial.
- **Descrição do comportamento:** A página começa com uma navegação discreta contendo a marca, acesso às seções de projetos e processo, e CTA de orçamento. No mobile, a navegação deve permanecer simples e os links podem ser reduzidos, sem esconder o CTA principal. O hero apresenta a mensagem sobre sites e landing pages que ajudam a transformar visitas em contatos, explica o benefício para empresas e autônomos e oferece um CTA primário de WhatsApp e um caminho secundário para ver projetos. A marca “Web Designer” e os destaques editoriais seguem o contraste tipográfico definido no design system. A disponibilidade para novos projetos só aparece se Diego confirmar que o status está atualizado.
- **Entradas e saídas:** Entradas: identidade, textos aprovados, número de WhatsApp confirmado e âncoras de navegação. Saídas: primeira dobra compreensível; CTA de WhatsApp com mensagem pré-preenchida; navegação até projetos e processo.
- **Dados/entidades envolvidos (conceitual):** Marca e assinatura profissional; mensagem principal; descrição de serviços; destino de WhatsApp; rótulos e destinos de navegação; status de disponibilidade, se confirmado.
- **Estados e transições:** Página carregada com navegação disponível; CTA direciona ao WhatsApp quando o número está configurado. Se o número ainda não estiver configurado, não deve ser publicado um link com destino de exemplo; essa configuração é pendência de publicação.
- **Regras de negócio:** Um único título H1 na página. A mensagem deve ser comercial e direta, sem garantia de vendas ou ranking no Google. O CTA principal deve ser identificável sem depender de cor isolada.
- **Validações:** Verificar se os rótulos dos links correspondem às seções existentes; verificar que o número do link WhatsApp é o confirmado por Diego; verificar legibilidade, contraste e área confortável de toque em telas móveis.
- **Fluxo do usuário (passo a passo):**
  1. A pessoa abre a página em celular ou desktop.
  2. Identifica a marca, a oferta e o público atendido.
  3. Escolhe solicitar orçamento ou conhecer os projetos.
- **Casos de borda e erros:** Se o número de WhatsApp estiver ausente ou inválido, não direcionar a um número fictício; manter o conteúdo informativo e indicar que o CTA precisa de configuração antes da publicação. Se uma âncora não existir, o link não deve ser exibido como funcional.
- **Impacto no existente:** Não se aplica; não há aplicação existente. A spec estabelece a identidade e a entrada principal da página.
- **Critérios de aceite (Dado/Quando/Então):**
  - Dado um visitante que acessa a página em um celular, quando a primeira dobra é exibida, então ele consegue identificar Diego, os serviços e o caminho para pedir orçamento sem rolagem horizontal.
  - Dado que o número comercial foi configurado, quando o visitante seleciona o CTA primário, então o WhatsApp abre com uma mensagem pré-preenchida contextualizada.
  - Dado que o número comercial não foi confirmado, quando a página é preparada para publicação, então nenhum link de exemplo é apresentado como contato real.
  - Dado que a pessoa seleciona “Ver projetos”, quando o link é ativado, então a página a leva à seção de projetos.
  - Dado que a página é renderizada, quando sua hierarquia de conteúdo é verificada, então existe apenas um H1 e os títulos das seções seguem uma ordem lógica.
- **Definição de pronto:** A navegação e a primeira dobra comunicam identidade e oferta; links e estados de contato foram conferidos; a experiência foi validada em larguras móveis e desktop; os requisitos globais de SEO e desempenho descritos nesta spec foram atendidos.
- **Dependências:** Nenhuma para estrutura e conteúdo. A ativação real do CTA depende da confirmação do número de WhatsApp.
- **Fora do escopo desta spec:** Conteúdo detalhado dos projetos, FAQ, envio do formulário, criação de campanhas ou garantia de conversão.

**Requisitos globais associados à página:** Usar estrutura semântica adequada; manter hierarquia de títulos com um H1; usar o título de busca `Diego | Web Designer — Criação de Sites e Landing Pages` e a descrição `Criação de sites profissionais e landing pages de alta conversão para empresas e autônomos. Design moderno, rápido, mobile-first e otimizado para o Google.`; priorizar imagens otimizadas e carregamento eficiente abaixo da primeira dobra; evitar dependências visuais desnecessariamente pesadas. A aparência deve partir do modo claro, das cores, tipografia, espaçamento e formas descritos em [docs/DESIGN.md](../DESIGN.md). Esses requisitos valem para todas as specs.

### Spec 02 — Proposta de valor, serviços e projetos demonstrativos

- **Fase:** Fase 2 — Oferta e confiança.
- **Objetivo (o quê):** Explicar para quem o serviço é indicado, apresentar Landing Pages e Sites Institucionais e exibir três exemplos demonstrativos relacionados a diferentes segmentos.
- **Intenção (por quê):** A pessoa precisa reconhecer sua necessidade na oferta e avaliar se o tipo de página proposto é compatível com seu objetivo, sem depender de jargões ou de resultados não comprovados.
- **Contexto:** Esta spec implementa as seções de proposta de valor e projetos da página única. Ela utiliza os segmentos, pilares e nomes exemplificativos já definidos no contexto do projeto; não pressupõe clientes ou portfólio real.
- **Atores:** Visitante potencial cliente; Diego, responsável por confirmar ou substituir nomes, textos, imagens e links antes da publicação.
- **Descrição do comportamento:** A seção de proposta de valor apresenta os benefícios de foco em conversão, experiência adequada para celular e preparação para desempenho e mecanismos de busca. Dentro dessa seção, descreve duas entregas: Landing Page para campanha ou captação e Site Institucional para apresentar um negócio ou profissional. Os exemplos são exibidos em cards visuais com segmento, nome provisório, objetivo proposto e indicação clara de que são demonstrativos/conceituais enquanto não forem substituídos por trabalhos autorizados. Os exemplos fornecidos são Clínica Odontológica Lumina, Almeida & Vasconcelos Advocacia e Studio Forma — Arquitetura & Interiores. Um CTA permite solicitar um projeto semelhante pelo WhatsApp. Links para ver um trabalho só aparecem quando houver URL real e aprovada.
- **Entradas e saídas:** Entradas: nomes e objetivos provisórios dos três exemplos; descrições dos serviços; mensagens e destino de WhatsApp. Saídas: explicação escaneável dos serviços e benefícios; cards demonstrativos; caminho para solicitar um projeto similar.
- **Dados/entidades envolvidos (conceitual):** Serviço (tipo, público, objetivo); pilar de valor (benefício); projeto demonstrativo (nome provisório, segmento, objetivo, material visual e estado de aprovação); CTA de projeto similar.
- **Estados e transições:** Um projeto pode estar como demonstrativo/provisório ou como trabalho real confirmado e autorizado. Só muda para “real” após Diego confirmar a natureza do trabalho e autorizar os materiais e afirmações exibidos. Link de visualização só é apresentado se houver destino real aprovado.
- **Regras de negócio:** Não inventar métricas, depoimentos, clientes, links, imagens de trabalhos concluídos ou resultados. Não prometer que a página gera vendas por si só. O texto deve explicar benefícios como objetivo e abordagem, não como resultado garantido. Os serviços ficam integrados à proposta de valor para manter as seis seções acordadas.
- **Validações:** Conferir que cada descrição se refere a objetivo proposto; identificar como demonstrativo qualquer exemplo ainda não confirmado; conferir existência e autorização de materiais e URLs antes de exibir links.
- **Fluxo do usuário (passo a passo):**
  1. A pessoa lê a proposta de valor e reconhece o serviço relacionado à sua necessidade.
  2. Compara os dois tipos de serviço e os exemplos por segmento.
  3. Seleciona o CTA de projeto similar para iniciar contato pelo WhatsApp.
- **Casos de borda e erros:** Se um projeto não tiver imagem autorizada, usar uma representação claramente conceitual ou não exibir imagem; não usar captura de tela ou identidade visual de terceiros sem autorização. Se um link de projeto não estiver confirmado, omitir o link de visualização e manter o CTA de contato. Se algum nome for substituído, revisar também segmento e descrição para evitar informação incoerente.
- **Impacto no existente:** Não se aplica; não há site implementado. Os exemplos são conteúdo inicial editável, não um histórico de portfólio confirmado.
- **Critérios de aceite (Dado/Quando/Então):**
  - Dado um visitante que busca uma landing page ou site institucional, quando lê a proposta de valor, então consegue identificar qual serviço se relaciona à sua necessidade.
  - Dado que os três exemplos ainda não foram confirmados como trabalhos reais, quando os cards são exibidos, então são identificados como demonstrativos/conceituais e não afirmam resultados obtidos.
  - Dado um exemplo sem URL aprovada, quando o card é exibido, então não oferece link de visualização fictício.
  - Dado que o visitante deseja algo semelhante a um exemplo, quando seleciona o CTA, então pode iniciar uma conversa contextualizada no WhatsApp.
- **Definição de pronto:** Os dois serviços e seus benefícios estão claros; os três exemplos estão identificados e descritos sem alegações não confirmadas; imagens e links respeitam autorização; o conteúdo permanece legível e organizado em mobile e desktop.
- **Dependências:** Spec 01 — Identidade, navegação e primeira dobra, para identidade da página, navegação e mensagem de contato.
- **Fora do escopo desta spec:** Criação de projetos reais, publicação de cases, produção de depoimentos, contratação de serviço, tabela de preços ou promessa de resultados.

### Spec 03 — Processo e dúvidas frequentes

- **Fase:** Fase 2 — Oferta e confiança.
- **Objetivo (o quê):** Explicar o processo de trabalho em três etapas e responder às dúvidas mais comuns em um FAQ compacto, integrado à mesma seção.
- **Intenção (por quê):** Tornar os próximos passos previsíveis e reduzir incertezas que podem impedir empresas e autônomos de iniciar uma conversa.
- **Contexto:** A seção utiliza o processo aprovado no contexto do projeto: alinhamento rápido, design e estrutura, publicação e suporte. O FAQ não cria uma sétima seção.
- **Atores:** Visitante potencial cliente; Diego, responsável por confirmar condições comerciais e operacionais específicas.
- **Descrição do comportamento:** A página apresenta as etapas em ordem: conversa inicial para entender negócio, público e objetivo; criação e revisão da estrutura e do design; publicação após aprovação, conforme o escopo combinado. Junto às etapas, um FAQ curto aborda prazo, preparação de textos e imagens, manutenção e investimento. As respostas devem orientar sem inventar prazo padrão, preço, manutenção inclusa ou obrigação de o cliente fornecer materiais. Quando a informação depende do projeto, a resposta direciona para alinhamento e orçamento pelo WhatsApp.
- **Entradas e saídas:** Entradas: nomes e explicações das três etapas; perguntas frequentes; canal de contato. Saídas: compreensão do processo e respostas iniciais às objeções, com CTA para conversar.
- **Dados/entidades envolvidos (conceitual):** Etapa do processo (ordem, título, explicação); pergunta frequente (pergunta e resposta aprovada); CTA para esclarecer dúvidas.
- **Estados e transições:** Não se aplica ao processo em si; ele é informativo. Se as perguntas forem apresentadas em controles expansíveis, cada item pode estar recolhido ou expandido, com estado perceptível e acesso por teclado.
- **Regras de negócio:** Não apresentar prazo fixo, preço, suporte contínuo, manutenção inclusa, domínio ou hospedagem como condição garantida. Informações específicas devem ser acordadas no orçamento. As respostas precisam ser curtas, claras e compatíveis com o escopo real do serviço.
- **Validações:** Conferir se cada resposta evita promessas não confirmadas; validar que controles expansíveis, se usados, possam ser acionados por teclado e indiquem seu estado.
- **Fluxo do usuário (passo a passo):**
  1. A pessoa consulta as etapas para entender como um projeto começa e avança.
  2. Lê a dúvida relacionada à sua objeção.
  3. Se a resposta depender do seu caso, inicia contato pelo WhatsApp ou segue para o formulário.
- **Casos de borda e erros:** Se ainda não houver resposta comercial aprovada para uma pergunta, não inventar uma condição; informar que o ponto será alinhado no orçamento. Se uma etapa depender da aprovação do cliente, deixar essa dependência explícita.
- **Impacto no existente:** Não se aplica; não há processo ou FAQ previamente publicado.
- **Critérios de aceite (Dado/Quando/Então):**
  - Dado um visitante que quer entender como contratar, quando lê a seção, então encontra as três etapas na ordem e identifica que a publicação depende da aprovação do projeto.
  - Dado que o visitante pergunta sobre prazo ou investimento, quando consulta o FAQ, então recebe orientação para obter uma estimativa conforme o escopo, sem prazo ou preço inventado.
  - Dado que o visitante pergunta sobre materiais ou manutenção, quando consulta o FAQ, então encontra uma resposta baseada no que está confirmado ou orientação para alinhar esse ponto antes do orçamento.
  - Dado que o FAQ usa itens expansíveis, quando o usuário navega por teclado, então consegue abrir e fechar cada resposta e perceber o estado atual.
- **Definição de pronto:** As três etapas e as respostas foram revisadas para não criar compromissos comerciais não confirmados; o conteúdo é conciso e a interação do FAQ, se houver, é acessível.
- **Dependências:** Spec 01 — Identidade, navegação e primeira dobra, para estrutura da página e canal de contato.
- **Fora do escopo desta spec:** Contrato, orçamento automático, prazo padrão, política de manutenção, suporte contínuo ou detalhamento técnico da produção de sites.

### Spec 04 — Fechamento, WhatsApp e formulário de contato

- **Fase:** Fase 3 — Captação de contatos.
- **Objetivo (o quê):** Encerrar a página com uma chamada clara para ação e disponibilizar WhatsApp e formulário curto como caminhos de contato.
- **Intenção (por quê):** Converter visitantes que já entenderam a oferta, permitindo contato imediato ou envio de dados sem exigir uma conversa iniciada naquele momento.
- **Contexto:** O projeto prevê formulário sem backend próprio e envio por serviço externo. O fornecedor não foi escolhido. O número de WhatsApp e o destino de recebimento do formulário ainda precisam ser configurados antes da publicação.
- **Atores:** Visitante potencial cliente; Diego, que recebe e responde aos contatos.
- **Descrição do comportamento:** O fechamento reforça o benefício de profissionalizar a presença online e apresenta um botão de WhatsApp com mensagem contextualizada. O formulário solicita nome, um meio de contato (WhatsApp ou e-mail), tipo de projeto (Landing Page ou Site Institucional) e, opcionalmente, breve descrição da necessidade. Antes do envio, o visitante é informado de que os dados serão usados para responder à solicitação. O formulário valida os campos obrigatórios, comunica o estado de envio e só mostra confirmação após o serviço externo confirmar o recebimento. Em erro, preserva os dados preenchidos quando possível, explica que o envio não foi concluído e oferece o WhatsApp. O rodapé apresenta somente informações confirmadas.
- **Entradas e saídas:** Entradas: nome; WhatsApp ou e-mail; tipo de projeto; descrição opcional; consentimento/aviso de uso; número de WhatsApp; serviço e destino de recebimento. Saídas: confirmação de recebimento ou mensagem de falha; abertura do WhatsApp; links de rodapé confirmados.
- **Dados/entidades envolvidos (conceitual):** Solicitação de contato (nome, canal de retorno, tipo de projeto, descrição opcional, estado de envio); destinatário; mensagem contextualizada; links de rodapé.
- **Estados e transições:** Inicial → validação local → enviando → sucesso, quando o serviço confirma; ou erro, quando a configuração, rede ou serviço impede a confirmação. O CTA de WhatsApp permanece como rota alternativa. Enquanto envia, prevenir envios duplicados e indicar que a solicitação está sendo processada.
- **Regras de negócio:** Nome, ao menos um meio de contato e tipo de projeto são obrigatórios. Não armazenar o lead em banco de dados próprio neste MVP. Não apresentar sucesso em caso de timeout, falha ou ausência de configuração do serviço. Não recolher dados sensíveis. Não exibir endereço ou perfis sociais não confirmados.
- **Validações:** Nome não pode estar vazio; ao menos WhatsApp ou e-mail deve ser informado em formato utilizável; tipo de projeto deve corresponder a uma opção apresentada; o aviso de uso dos dados deve estar disponível antes do envio; o destino do serviço externo precisa estar configurado e testado.
- **Fluxo do usuário (passo a passo):**
  1. A pessoa chega ao fechamento e escolhe WhatsApp ou formulário.
  2. No formulário, informa nome, canal de retorno, tipo de projeto e, se desejar, contexto adicional.
  3. Confere o aviso de uso dos dados e envia a solicitação.
  4. Recebe confirmação somente se o serviço confirmar o recebimento; caso contrário, vê uma mensagem de falha e pode usar o WhatsApp.
- **Casos de borda e erros:** Se nenhum canal de retorno for informado, impedir envio e indicar o campo pendente. Se WhatsApp e e-mail tiverem formato inválido, explicar como corrigir sem apagar os demais dados. Se o serviço externo estiver indisponível, apresentar erro explícito, não alegar que Diego recebeu a solicitação e manter o caminho alternativo pelo WhatsApp. Se houver clique repetido durante o envio, evitar solicitações duplicadas.
- **Impacto no existente:** Não se aplica; não há formulário ou fluxo de contato existente.
- **Critérios de aceite (Dado/Quando/Então):**
  - Dado que nome, canal de retorno e tipo de projeto estão válidos, quando o serviço externo confirma o recebimento, então a página apresenta uma confirmação clara sem recarregar e sem sugerir um segundo envio.
  - Dado que falta nome, canal de retorno ou tipo de projeto, quando a pessoa tenta enviar, então o formulário aponta o que precisa ser corrigido e não envia os dados.
  - Dado que o serviço falha ou não está configurado, quando a pessoa envia, então a página informa que não foi possível confirmar o envio e oferece o WhatsApp como alternativa.
  - Dado que a pessoa seleciona WhatsApp, quando o CTA é ativado, então o destino usa o número confirmado e uma mensagem que menciona o pedido de orçamento pelo site.
  - Dado que a pessoa ainda não enviou o formulário, quando consulta o formulário, então encontra a finalidade do uso dos dados antes de fornecer suas informações.
- **Definição de pronto:** O destino do serviço e o número de WhatsApp foram configurados; validação, estados de envio, sucesso e erro foram testados; a mensagem de privacidade foi revisada; nenhum erro aparece como envio bem-sucedido; o fechamento funciona em mobile e desktop.
- **Dependências:** Spec 01 — Identidade, navegação e primeira dobra, para a identidade e regras globais da página. A ativação do envio depende da escolha e configuração do serviço externo e do destinatário.
- **Fora do escopo desta spec:** Banco de dados, painel de leads, automações de CRM, disparo de campanhas, resposta automática, pagamentos e acompanhamento de clientes.

## 14. Ordem recomendada de implementação

1. Spec 01 — Identidade, navegação e primeira dobra.
2. Spec 02 — Proposta de valor, serviços e projetos demonstrativos.
3. Spec 03 — Processo e dúvidas frequentes.
4. Spec 04 — Fechamento, WhatsApp e formulário de contato.

Seguir essa ordem estabelece primeiro a identidade e a navegação da página, depois explica a oferta e reduz objeções, e por fim conecta os caminhos de conversão. As dependências de conteúdo e de configuração comercial devem ser resolvidas antes de publicar os respectivos CTAs e formulários.

## 15. Decisões confirmadas e pontos a validar

**Decisões confirmadas:**

- Este documento é um PRD inicial para o site MVP de Diego | Web Designer.
- A página mantém a arquitetura de seis seções do contexto aprovado. Serviços ficam integrados à proposta de valor; o FAQ curto fica integrado ao processo.
- A stack de alto nível é Next.js com TypeScript.
- A direção visual é modo claro, minimalismo editorial, sans-serif limpa com destaques serifados em itálico, cards discretos e CTAs de alto contraste.
- Os nomes Clínica Odontológica Lumina, Almeida & Vasconcelos Advocacia e Studio Forma são exemplos editáveis, não confirmação de cases reais.

**Premissas e pendências antes da publicação:**

- Confirmar o número de WhatsApp e revisar as mensagens pré-preenchidas.
- Escolher e configurar o serviço externo do formulário e o destino que receberá os leads.
- Revisar o aviso de uso dos dados do formulário conforme o serviço e o processo real de atendimento.
- Confirmar textos finais, imagens e se cada projeto demonstrativo será substituído por trabalho real autorizado.
- Aprovar respostas sobre prazos, materiais, manutenção, suporte, domínio e hospedagem; enquanto não houver decisão, não publicar compromissos específicos.
- Confirmar se haverá links de redes sociais, localização e configuração de analytics.
