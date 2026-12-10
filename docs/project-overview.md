# Visão geral do projeto

Última atualização: 2026-12-10

## Produto

O Diego | Web Designer é uma landing page comercial de página única para apresentar a
oferta de criação de sites institucionais e landing pages. A página tem como público
profissionais autônomos e pequenas empresas e transforma interesse em contato pelo
WhatsApp ou por formulário externo.

## Experiência principal

A página reúne seis áreas integradas:

1. Navegação com marca e links para projetos e processo.
2. Primeira dobra com proposta principal e chamadas para orçamento.
3. Proposta de valor e os serviços Landing Page e Site Institucional.
4. Projetos demonstrativos identificados como conceituais.
5. Processo de trabalho em três etapas e perguntas frequentes.
6. Área de contato com WhatsApp e formulário.

## Funcionalidades implementadas

- Renderização de uma página responsiva em português do Brasil.
- CTAs contextuais para WhatsApp com mensagens pré-preenchidas.
- Ocultação dos links de WhatsApp ou redes sociais quando não configurados.
- Formulário com nome, contato, tipo de projeto e contexto opcional.
- Estados de envio, sucesso e erro no formulário com limite de 15 segundos.
- Três projetos demonstrativos sem links ou imagens que indiquem clientes reais.
- Disponibilidade opcional para novos projetos.
- Google Tag Manager opcional e registro de cliques em elementos `data-cta`.
- Navegação por âncoras, FAQ expansível e suporte a redução de movimento.

## Conteúdo e limites

Os projetos Lumina, Almeida & Vasconcelos e Studio Forma são exemplos provisórios.
Não representam clientes, resultados ou trabalhos aprovados até serem substituídos e
confirmados por Diego.

O projeto não possui painel administrativo, banco de dados, autenticação, CMS ou
pagamentos. O recebimento do formulário depende de um endpoint externo configurado
por variável de ambiente. Preços, prazos e condições comerciais não são definidos pela
página.

Detalhes de interface estão em [DESIGN.md](DESIGN.md). A arquitetura técnica está em
[architecture.md](architecture.md). As instruções de execução estão no [README](../README.md).
