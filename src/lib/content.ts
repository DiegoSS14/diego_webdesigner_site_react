export type Service = {
  title: string;
  description: string;
};

export type PortfolioProject = {
  name: string;
  segment: string;
  objective: string;
  service: "Landing Page" | "Site Institucional";
  demonstrative: true;
  approved: false;
  imageUrl?: never;
  projectUrl?: never;
};

export const services: Service[] = [
  {
    title: "Landing Page",
    description:
      "Uma página direta para campanhas e ações de captação, organizada para levar a pessoa à próxima conversa.",
  },
  {
    title: "Site Institucional",
    description:
      "Uma presença completa para apresentar o negócio, explicar os serviços e facilitar o contato.",
  },
];

export const valuePillars = [
  {
    title: "Foco em conversão",
    description:
      "Textos persuasivos e caminhos claros ajudam a conduzir a visita até o pedido de orçamento.",
  },
  {
    title: "Experiência mobile",
    description:
      "Estrutura pensada para leitura, navegação e contato confortáveis em celulares.",
  },
  {
    title: "Preparação para busca",
    description:
      "Estrutura organizada e carregamento atento deixam a página pronta para receber visibilidade orgânica.",
  },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    name: "Clínica Odontológica Lumina",
    segment: "Saúde & Estética",
    objective:
      "Landing page para apresentar implantes e lentes de contato dental e facilitar o agendamento pelo WhatsApp.",
    service: "Landing Page",
    demonstrative: true,
    approved: false,
  },
  {
    name: "Almeida & Vasconcelos Advocacia",
    segment: "Jurídico / Corporativo",
    objective:
      "Site institucional focado em transmitir autoridade, explicar áreas de atuação e facilitar consultas empresariais.",
    service: "Site Institucional",
    demonstrative: true,
    approved: false,
  },
  {
    name: "Studio Forma — Arquitetura & Interiores",
    segment: "Arquitetura / Autônomos",
    objective:
      "Portfólio visual para apresentar projetos residenciais e facilitar uma conversa sobre trabalhos similares.",
    service: "Site Institucional",
    demonstrative: true,
    approved: false,
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Alinhamento rápido",
    description:
      "Conversamos pelo WhatsApp para entender seu negócio, seu público e o objetivo da página.",
  },
  {
    number: "02",
    title: "Design & estrutura",
    description:
      "Eu organizo o layout e os textos para sua aprovação antes de avançar.",
  },
  {
    number: "03",
    title: "Publicação",
    description:
      "Com tudo aprovado e as condições acordadas, preparo a página para publicação.",
  },
];

export const faqItems = [
  {
    question: "Em quanto tempo meu site fica pronto?",
    answer:
      "O prazo é definido após alinharmos o escopo, os materiais e a aprovação do projeto.",
  },
  {
    question: "O investimento é fechado?",
    answer:
      "Não há um preço fixo apresentado nesta página. O orçamento considera o tipo de página e o trabalho necessário.",
  },
  {
    question: "O projeto inclui domínio e hospedagem?",
    answer:
      "Essas condições são definidas no orçamento e devem ser confirmadas antes da contratação.",
  },
  {
    question: "Quem cuida das alterações depois da publicação?",
    answer:
      "A manutenção, o suporte e eventuais alterações são acordados de forma transparente no momento do projeto.",
  },
];
