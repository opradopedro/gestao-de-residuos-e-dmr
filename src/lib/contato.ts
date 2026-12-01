// Contato exibido no popup e no rodapé da demonstração.
// Só números, com 55 + DDD + número.
export const WHATSAPP = "5513991585143";
export const WHATSAPP_EXIBICAO = "(13) 99158-5143";
export const SITE_ORLA = "https://orlastudio.net.br";
export const MENSAGEM_WHATSAPP =
  "Oi! Vi o sistema de conferência de DMR e queria um sistema assim para a minha rotina.";

export function linkWhatsApp(): string {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MENSAGEM_WHATSAPP)}`;
}
