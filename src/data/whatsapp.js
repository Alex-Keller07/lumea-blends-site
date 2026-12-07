// Número e mensagens do WhatsApp, centralizados aqui.
export const WHATSAPP_NUMERO = "5551996068476";

export const MENSAGENS = {
  banner: "Oi! Vim pelo site da Luméa e quero fazer um pedido 🌿",
  flutuante: "Oi! Estou no site da Luméa e queria tirar uma dúvida 🌿",
  ajudaEscolher: "Oi! Quero ajuda pra escolher o blend ideal pra mim 🧉",
  depoimentos: "Oi! Vi os depoimentos no site e quero conhecer os blends da Luméa ✨",
  kitNatal: "Oi! Quero saber mais sobre o Kit de Natal e os presentes da Luméa 🎁",
  rodape: "Oi! Vim pelo site da Luméa e queria saber sobre os produtos e a entrega na minha cidade 🌿",
  generico: "Oi! Vim pelo site da Luméa e quero saber mais 🌿",
};

// A mensagem do pedido (carrinho) é montada em src/data/carrinho.js.

export function linkWhatsApp(mensagem) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}
