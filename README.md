# Diego | Web Designer

Landing page e portfólio comercial para apresentar serviços de criação de sites institucionais e landing pages para profissionais autônomos e empresas. O projeto busca transformar visitas em oportunidades de negócio com uma experiência rápida, responsiva e pensada para conversão.

## Como funciona

A página reúne a apresentação dos serviços, seus principais benefícios, projetos demonstrativos e as etapas de trabalho. A pessoa interessada pode iniciar uma conversa pelo WhatsApp ou enviar seus dados pelo formulário de contato. O formulário envia as informações para um endpoint externo configurado, sem banco de dados ou backend próprio.

Os projetos exibidos no portfólio são exemplos demonstrativos, não trabalhos aprovados ou publicados.

## Executar localmente

Requer Node.js e npm.

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Configuração de contato

Configure as variáveis de ambiente públicas para habilitar os contatos:

- `NEXT_PUBLIC_WHATSAPP_NUMBER`: número de WhatsApp com DDD; o código do país `55` pode ser omitido.
- `NEXT_PUBLIC_FORM_ENDPOINT`: endpoint externo que recebe os dados do formulário.

Sem essas configurações, os canais correspondentes não estarão disponíveis.

## Tecnologias

Next.js, React, TypeScript e Tailwind CSS.
