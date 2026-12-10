# Briefing de descoberta — formulário de contato por e-mail

> Material de entrada para um futuro PRD. Este documento não é o PRD, um plano
> técnico nem autorização para iniciar a implementação.
>
> Decisões registradas em 10/12/2026.

## Objetivo

Fazer com que os envios do formulário de contato existente cheguem por e-mail,
sem contratar uma plataforma paga de envio. O volume inicial esperado é baixo;
uma integração gratuita com limites de uso é aceitável.

## Contexto atual do projeto

- O formulário está em `src/components/contact-form.tsx` e solicita nome,
  WhatsApp ou e-mail, tipo de projeto e contexto opcional.
- O formulário envia os dados para um endpoint externo configurado por
  `NEXT_PUBLIC_FORM_ENDPOINT`; não há backend nem banco de dados próprios.
- A interface já apresenta estados de envio, sucesso e erro, e pode oferecer o
  WhatsApp como alternativa.
- O projeto usa Next.js com App Router e será hospedado na Vercel.

Este briefing complementa as pendências de fornecedor e destino registradas no
[PRD do site](./diego-web-designer.md), sem alterá-lo.

## Decisões confirmadas

### Formulário e atendimento

- Manter os campos existentes; não adicionar campos nesta iniciativa.
- Enviar uma notificação apenas para Diego. Não enviar confirmação automática
  para quem preenche o formulário.
- Quando o contato informado for um endereço de e-mail válido, permitir que a
  resposta à notificação seja direcionada ao cliente. Se for WhatsApp, manter o
  contato disponível no conteúdo da notificação.
- Exibir uma nota breve e discreta sobre a finalidade dos dados e o uso de
  provedores externos, sem exigir checkbox.
- As mensagens ficam somente na caixa de e-mail e serão excluídas manualmente.
  Não criar painel, banco de dados ou cópia paralela no site.

### Destinatário e ambientes

- Usar destinatários diferentes para desenvolvimento e produção:
  - desenvolvimento/testes: e-mail pessoal de Diego;
  - produção: conta Gmail dedicada ao formulário.
- A conta Gmail dedicada será tanto remetente quanto caixa de recebimento em
  produção.
- O destinatário deve ser configurável por variáveis de ambiente, com valores
  distintos para desenvolvimento e produção.
- Segredos de envio devem permanecer no servidor e nas configurações privadas
  da hospedagem; nunca usar variáveis `NEXT_PUBLIC_*` para credenciais.

### Envio e proteção contra spam

- Usar Gmail SMTP como integração gratuita de envio, considerando os limites e
  as regras do provedor.
- A conta dedicada deverá ter verificação em duas etapas. A senha de app será
  criada pelo responsável somente quando decidir implementar e guardada como
  segredo; não deve ser compartilhada em conversas nem gravada no código.
- Usar Cloudflare Turnstile. Se a validação falhar ou estiver indisponível,
  bloquear o envio e oferecer o WhatsApp como alternativa quando configurado.
- Só apresentar sucesso ao visitante após confirmação de que o envio foi
  aceito pelo serviço de e-mail.

## Trade-offs aceitos

- A entrega depende da disponibilidade e dos limites gratuitos do Gmail e da
  Vercel; os limites e termos devem ser conferidos novamente antes da publicação.
- O CAPTCHA reduz spam, mas pode impedir um envio legítimo. O WhatsApp é a
  alternativa definida para esse caso.
- O Gmail será o único histórico dos pedidos. Não haverá backup ou visualização
  dentro do site; a exclusão será manual.
- A hospedagem será na Vercel, não diretamente no GitHub Pages. A documentação
  atual da Vercel informa que funções Node.js aceitam SMTP pelas portas 465 e
  587, enquanto a porta 25 é bloqueada; validar novamente ao implementar.

## Pendências para o futuro PRD e publicação

- Definir o domínio público de produção e cadastrá-lo como hostname permitido
  no Turnstile. O domínio ainda não foi escolhido.
- Definir como os ambientes locais, Preview e Production da Vercel mapearão os
  destinatários e as chaves do Turnstile.
- Criar/configurar a conta Gmail dedicada, ativar verificação em duas etapas e
  gerar a senha de app no momento da implementação.
- Definir os nomes finais das variáveis de ambiente e configurá-las localmente
  e na Vercel, mantendo os segredos privados.
- Escrever o texto final da nota de privacidade e o conteúdo/assunto da
  notificação recebida.
- Confirmar os planos, limites e termos vigentes do Gmail, Vercel e Cloudflare
  antes de publicar.
- Prever testes de envio válido, falha de e-mail, falha/indisponibilidade do
  CAPTCHA, destinatários por ambiente, `Reply-To` e alternativa de WhatsApp.

## Referências

- [PRD atual do site](./diego-web-designer.md)
- [Arquitetura atual](../architecture.md)
- [Componente do formulário](../../src/components/contact-form.tsx)
- [Orientação da Vercel sobre SMTP](https://vercel.com/kb/guide/serverless-functions-and-smtp)
- [Orientação do Google sobre senhas de app](https://support.google.com/accounts/answer/185833?hl=pt-BR)
