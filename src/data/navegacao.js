// Navegação do site, num lugar só: menu (☰), barra de categorias e atalhos da página inicial.
// nome: texto do menu · curto: texto da barra/atalhos · icone: nome em src/components/Icone.astro
// frase: linha de apoio no menu aberto do celular

export const PAGINAS = [
  { nome: "Início", href: "/", icone: "casa", frase: "Página inicial" },
  { nome: "Chás", curto: "Chás", href: "/chas/", icone: "folha", frase: "Blends para chimarrão e infusão" },
  { nome: "Temperos", curto: "Temperos", href: "/temperos/", icone: "chama", frase: "Uma nova expressão de sabor" },
  {
    nome: "Kits e Presentes",
    curto: "Kits",
    href: "/kits-e-presentes/",
    icone: "presente",
    frase: "Para surpreender quem você ama",
  },
  {
    nome: "Bastidores & Dicas",
    curto: "Bastidores",
    href: "/bastidores-e-dicas/",
    icone: "video",
    frase: "Como fazemos e como usar",
  },
  { nome: "Nossa História", href: "/nossa-historia/", icone: "coracao", frase: "Quem dá vida à Luméa" },
  { nome: "Contato", href: "/contato/", icone: "conversa", frase: "Fale com a gente" },
];

const porHref = (href) => PAGINAS.find((p) => p.href === href);

// Barra de categorias fixa (celular)
export const BARRA_CATEGORIAS = [
  { ...porHref("/chas/"), rotulo: "Chás" },
  { ...porHref("/temperos/"), rotulo: "Temperos" },
  { ...porHref("/kits-e-presentes/"), rotulo: "Kits e Presentes" },
  { ...porHref("/bastidores-e-dicas/"), rotulo: "Bastidores" },
  { ...porHref("/nossa-historia/"), rotulo: "Nossa História" },
];

// Atalhos "O que você procura?" na página inicial
export const ATALHOS = ["/chas/", "/temperos/", "/kits-e-presentes/", "/bastidores-e-dicas/"].map((href) => {
  const p = porHref(href);
  return { ...p, rotulo: p.curto };
});

/** A página atual pertence a este link? (ex.: /chas/harmonia/ ativa "Chás") */
export function estaAtivo(href, caminhoAtual) {
  if (href === "/") return caminhoAtual === "/";
  return caminhoAtual === href || caminhoAtual.startsWith(href);
}
