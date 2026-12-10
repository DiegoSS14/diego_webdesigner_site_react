# Diego | Web Designer

Landing page e portfólio comercial para apresentar serviços de criação de sites institucionais e landing pages para profissionais autônomos e empresas. O projeto busca transformar visitas em oportunidades de negócio com uma experiência rápida, responsiva e pensada para conversão.

Última atualização: 2026-12-10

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

Scripts disponíveis:

- `npm run dev`: inicia o servidor de desenvolvimento.
- `npm run build`: gera a versão de produção.
- `npm start`: executa o build de produção.
- `npm run lint`: executa a validação TypeScript sem gerar arquivos.
- `npm test`: informa que o projeto ainda não possui suíte automatizada.

## Configuração de contato

Configure as variáveis de ambiente públicas para habilitar os contatos:

- `NEXT_PUBLIC_WHATSAPP_NUMBER`: número de WhatsApp com DDD; o código do país `55` pode ser omitido.
- `NEXT_PUBLIC_FORM_ENDPOINT`: endpoint externo que recebe os dados do formulário.
- `NEXT_PUBLIC_AVAILABLE_STATUS`: use `true` para exibir "Disponível para novos projetos".
- `NEXT_PUBLIC_GTM_ID`: ID do Google Tag Manager usado para carregar a tag e registrar os CTAs.
- `NEXT_PUBLIC_INSTAGRAM_URL`: URL pública exibida no rodapé.
- `NEXT_PUBLIC_LINKEDIN_URL`: URL pública exibida no rodapé.
- `NEXT_PUBLIC_DRIBBBLE_URL`: URL pública exibida no rodapé.
- `NEXT_PUBLIC_LOCATION`: texto de localização exibido no rodapé.

Sem essas configurações, os canais correspondentes não estarão disponíveis.

## Tecnologias

Next.js, React, TypeScript e Tailwind CSS.
