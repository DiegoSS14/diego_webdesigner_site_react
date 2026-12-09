export type CtaContext =
  | "header"
  | "hero"
  | "portfolio"
  | "closing";

const contextMessages: Record<CtaContext, string> = {
  header:
    "Olá, Diego! Vim pelo seu site e gostaria de solicitar um orçamento.",
  hero:
    "Olá, Diego! Vim pelo seu site e gostaria de um orçamento para criar uma página.",
  portfolio:
    "Olá, Diego! Vi os projetos do seu site e quero conversar sobre um projeto semelhante.",
  closing:
    "Olá, Diego! Quero profissionalizar minha presença online e conversar sobre um projeto.",
};

export function getWhatsAppLink(context: CtaContext): string | null {
  const configuredNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim();
  if (!configuredNumber) {
    return null;
  }

  const digits = configuredNumber.replace(/\D/g, "");
  const number = digits.startsWith("55") ? digits : `55${digits}`;
  if (!/^55\d{10,11}$/.test(number)) {
    return null;
  }

  const text = encodeURIComponent(contextMessages[context]);
  return `https://wa.me/${number}?text=${text}`;
}

export function isFormEndpointConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim());
}
