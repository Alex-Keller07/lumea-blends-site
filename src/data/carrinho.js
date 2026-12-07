// Regras do carrinho: preço em reais, mensagem do pedido para o WhatsApp e sugestões.
// Funções puras (sem tocar na página), usadas pelo componente Carrinho.astro.

/** 1234.5 -> "R$ 1.234,50" */
export function formatarPreco(valor) {
  const [inteiro, centavos] = Number(valor).toFixed(2).split(".");
  const comPontos = inteiro.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `R$ ${comPontos},${centavos}`;
}

/**
 * Soma o carrinho.
 * itens: [{ nome, tamanho, preco (number|null), quantidade }]
 * Retorna { soma, temSemPreco, temComPreco }.
 */
export function calcularTotal(itens) {
  let soma = 0;
  let temSemPreco = false;
  let temComPreco = false;
  for (const item of itens) {
    if (typeof item.preco === "number") {
      soma += item.preco * item.quantidade;
      temComPreco = true;
    } else {
      temSemPreco = true;
    }
  }
  return { soma, temSemPreco, temComPreco };
}

/** Texto do total, igual no carrinho e na mensagem. */
export function textoTotal(itens) {
  const { soma, temSemPreco, temComPreco } = calcularTotal(itens);
  if (!temSemPreco) return `Total: ${formatarPreco(soma)}`;
  if (!temComPreco) return "Total: a confirmar";
  return `Total parcial: ${formatarPreco(soma)} + itens a confirmar`;
}

/**
 * Monta a mensagem do pedido.
 * dados: { nome, bairro, entrega ("Entrega" | "Retirada" | ""), obs }
 */
export function montarMensagemPedido(itens, dados = {}) {
  const linhas = ["Olá, Luméa! 🌿 Quero fazer este pedido pelo site:", "", "🛍️ *Meu pedido*"];

  itens.forEach((item, i) => {
    linhas.push(`${i + 1}. ${item.nome} – ${item.tamanho}`);
    if (typeof item.preco === "number") {
      linhas.push(
        `   ${item.quantidade} x ${formatarPreco(item.preco)} = ${formatarPreco(item.preco * item.quantidade)}`
      );
    } else {
      linhas.push(`   ${item.quantidade} x valor a confirmar`);
    }
  });

  linhas.push("", `💰 *${textoTotal(itens)}*`);

  const extras = [];
  const limpo = (t) => (t ?? "").toString().trim();
  if (limpo(dados.nome)) extras.push(`👤 Nome: ${limpo(dados.nome)}`);
  if (limpo(dados.bairro)) extras.push(`📍 Bairro/Cidade: ${limpo(dados.bairro)}`);
  if (limpo(dados.entrega)) extras.push(`🚚 ${limpo(dados.entrega)}`);
  if (limpo(dados.obs)) extras.push(`📝 Obs.: ${limpo(dados.obs)}`);
  if (extras.length) linhas.push("", ...extras);

  return linhas.join("\n");
}

/**
 * Escolhe 2 sugestões que NÃO estão no carrinho.
 * - chá: outro chá + um tempero
 * - tempero: outro tempero + um chá
 * - kit: os mais amados
 * A ordem de preferência vem do campo "sugestoes" do produto em produtos.json;
 * se faltar opção ali, completa com o restante do catálogo.
 */
export function escolherSugestoes(catalogo, slugAdicionado, slugsNoCarrinho, quantas = 2) {
  const produto = catalogo.find((p) => p.slug === slugAdicionado);
  if (!produto) return [];

  const bloqueados = new Set([...slugsNoCarrinho, slugAdicionado]);
  const porSlug = new Map(catalogo.map((p) => [p.slug, p]));
  const preferidos = (produto.sugestoes ?? []).map((s) => porSlug.get(s)).filter(Boolean);
  // Preferidos primeiro, depois o resto do catálogo (mais amados e destaques na frente).
  const resto = catalogo
    .filter((p) => !preferidos.includes(p))
    .sort((a, b) => Number(!!b.maisAmado) - Number(!!a.maisAmado) || Number(!!b.destaque) - Number(!!a.destaque));
  const candidatos = [...preferidos, ...resto].filter((p) => !bloqueados.has(p.slug));

  const escolhidos = [];
  const pegar = (filtro) => {
    const achado = candidatos.find((p) => filtro(p) && !escolhidos.includes(p));
    if (achado) escolhidos.push(achado);
  };

  if (produto.categoria === "kits") {
    pegar((p) => p.maisAmado);
    pegar((p) => p.maisAmado);
  } else {
    const outra = produto.categoria === "chas" ? "temperos" : "chas";
    pegar((p) => p.categoria === produto.categoria);
    pegar((p) => p.categoria === outra);
  }
  // Se não houver opção da regra (ex.: todos já no carrinho), completa com o que sobrar.
  while (escolhidos.length < quantas) {
    const antes = escolhidos.length;
    pegar(() => true);
    if (escolhidos.length === antes) break;
  }
  return escolhidos.slice(0, quantas);
}
