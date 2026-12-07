# Projeto: Site da Luméa Blends

> Este arquivo é a passagem de tudo o que já foi definido para este site. Leia por completo antes de começar e siga as fases na ordem. Responda e escreva sempre em **português do Brasil**.

---

## 1. Quem é o cliente

- **Marca:** Luméa Blends (Instagram: @lumea.blends)
- **Nicho:** chás artesanais para chimarrão e infusão (frutas, flores, ervas e especiarias) e a linha **Luméa Temperos** (temperos naturais).
- **Diferencial:** tudo é feito à mão pela própria Luméa, em pequenos lotes, com combinações autorais. A marca **não** compra blends prontos de ninguém.
- **Região:** Rio Grande do Sul (DDD 51). Região de entrega: [A DEFINIR].
- **Endereço oficial do site:** https://lumeablends.vercel.app (publicado na Vercel a partir da branch `main`). Está definido em `astro.config.mjs` (`site`), que alimenta as tags Open Graph e o sitemap, e em `public/robots.txt`. Os endereços antigos (`lumea-blends-site.vercel.app` e `lumea-blends-site-gamma.vercel.app`) não devem mais aparecer no projeto.

## 2. Objetivo do site

- **Vitrine de credibilidade que leva para o WhatsApp.** NÃO é e-commerce completo.
- **Sem** pagamento online, **sem** login/cadastro e **sem** checkout.
- **Tem carrinho**, e a finalização é feita pelo WhatsApp: a pessoa monta o carrinho e toca em "Comprar pelo WhatsApp", que abre o WhatsApp da Luméa com o pedido já escrito (ver seção 9).
- O site vai receber tráfego pago (Meta Ads: Instagram e Facebook), então a maioria das visitas vem do **celular**. Prioridade máxima: **leve, rápido e perfeito no celular**. Uma versão anterior feita no Lovable ficou pesada e as imagens demoravam para carregar no celular; isso não pode se repetir.
- O site precisa transmitir **credibilidade, autoridade e confiança**, mostrando o processo artesanal com carinho e responsabilidade.

## 3. Referência de estrutura

**Site de referência:** https://www.serenaencantos.com.br/
**Página de categoria de referência:** https://www.serenaencantos.com.br/blends/?mpage=2

A dona da Luméa admira a Serena Encantos e quer um site com **a mesma estrutura e organização**. O design, as cores, os textos e as imagens serão **da Luméa**.

### Regras para a referência
- Recrie **somente a estrutura**: ordem das seções, navegação, organização dos blocos, grade de produtos, layout dos cards, filtros, ordenação, perguntas frequentes, selos de confiança e rodapé.
- **NÃO copie** textos, imagens, logo, nome, marca nem código da Serena. Use textos e espaços reservados neutros até a Fase 2.
- A Serena usa Nuvemshop com carrinho. Na Luméa, onde a Serena tem "Adicionar ao carrinho / Comprar", entra o botão **"Adicionar ao carrinho"**, e o carrinho finaliza no WhatsApp (não há pagamento no site).
- Ignore estas partes da Serena, que não existem na Luméa: login/cadastro, pagamento online, newsletter, atacado, "Seja um revendedor", "Seu chá com sua marca" e "Acessórios".

### Estrutura da página inicial da Serena (para mapear)
1. Faixa de promoção no topo
2. Cabeçalho com logo e menu
3. Banner em carrossel com várias imagens
4. "Produtos em destaque" (carrossel de produtos)
5. Frase e parágrafo de apresentação
6. Banner das embalagens
7. Blocos de categoria (Blends, Kits, Acessórios)
8. Seção de atacado (NÃO usar)
9. "Categorias em destaque"
10. "Os mais amados" (carrossel de produtos)
11. Newsletter (NÃO usar)
12. Perguntas frequentes
13. Selos de confiança (compra segura, frete, formas de pagamento)
14. Frase de fechamento
15. Rodapé (Instagram, WhatsApp, links, formas de pagamento)

### Estrutura da página de categoria da Serena (para mapear)
- Trilha de navegação (Início > Blends), título e contagem de produtos
- Ordenação (menor preço, maior preço, A-Z, Z-A, mais vendidos)
- Filtros por tamanho/embalagem e por faixa de preço
- Grade de cards: foto, nome, preço, seletor de tamanho e botões
- Botão "Mostrar mais produtos"

**Onde a Luméa deve ser MELHOR que a Serena:** os cards da Luméa mostram os **ingredientes**; o site tem **depoimentos**, **feed do Instagram** e mostra o **processo artesanal**. A Serena não tem nenhum desses.

---

## 4. Fases do trabalho

### Fase 1: Estrutura (wireframe funcional)
- Monte todas as páginas e seções com a estrutura da referência, já adaptada ao mapa da Luméa (seção 6).
- Use espaços reservados neutros (blocos cinza/bege com "Foto em breve") e textos provisórios.
- Já deixe funcionando: menu fixo, menu hambúrguer no celular, carrosséis, filtros, ordenação, seletor de tamanho e links de WhatsApp com mensagem.
- Ao terminar, rode o servidor local, me mostre e espere minha aprovação antes da Fase 2.

### Fase 2: Identidade da Luméa
- Aplique cores, fontes, ornamentos, textura, degradês e os textos da seção 7.
- Eu vou enviar logo, fotos, vídeos, fontes, preços, links e o número do WhatsApp aos poucos. Substitua os espaços reservados conforme o material chegar.

### Fase 3: Otimização e publicação
- Lighthouse mobile com nota 90 ou mais em Performance, Acessibilidade, Boas Práticas e SEO.
- Publicação gratuita na Vercel ou na Netlify, com o domínio da Luméa quando houver.

Trabalhe uma fase de cada vez. Antes de qualquer mudança grande, explique em poucas linhas o que vai fazer. Sou iniciante em programação: me guie passo a passo nos comandos de terminal.

---

## 5. Tecnologia e performance (obrigatório)

- **Stack sugerida:** Astro (site estático) + CSS próprio ou Tailwind. Sem frameworks pesados no navegador. Se tiver um motivo forte para outra opção, explique antes.
- **Produtos em um único arquivo de dados** (ex.: `src/data/produtos.json`), com nome, categoria, ingredientes, descrição, sensação, como usar, tamanhos e preços, fotos e destaque. Assim eu edito produtos sem mexer no layout.
- **Imagens:** converter para WebP/AVIF, gerar várias larguras (`srcset`/`sizes`), `loading="lazy"` em tudo que não aparece de cara, prioridade só na primeira imagem do banner, largura e altura sempre definidas (sem pulos de layout). Use o componente de imagem do Astro.
- **Fontes:** hospedadas no próprio site (sem depender do Google Fonts em tempo real), só os pesos usados, `font-display: swap`, pré-carregar a fonte do título.
- **Carrosséis:** feitos com CSS scroll-snap e o mínimo de JavaScript. Sem bibliotecas pesadas de carrossel.
- **Vídeos:** nunca hospedar vídeo pesado no site. Use incorporação leve (Instagram/YouTube carregando só ao clicar) ou MP4 curto e comprimido com pôster.
- Respeitar `prefers-reduced-motion`: com ele ativado, os carrosséis não passam sozinhos e as animações são desligadas.
- Site pensado primeiro para o celular (mobile-first).
- SEO básico: título e descrição por página, Open Graph com imagem (para ficar bonito ao compartilhar no WhatsApp), favicon com a logo.

---

## 6. Mapa do site da Luméa

**Menu (fixo no topo):** Início | Chás | Temperos | Kits e Presentes | Bastidores & Dicas | Nossa História | Contato

- Menu fixo (sticky), fundo creme com leve desfoque e sombra suave ao rolar. Logo à esquerda. No celular, menu hambúrguer com a palavra "Menu" (Lato 11px) embaixo das três barrinhas.
- **Navegação centralizada** em `src/data/navegacao.js` (nomes, links, ícones e frases), usada pelo menu, pela barra de categorias e pelos atalhos. Ícones de linha fina dourados em `src/components/Icone.astro` (sem emojis coloridos).
- **Barra de categorias fixa** (celular e tablet, até 860px), logo abaixo do menu e fixa junto com ele ao rolar: 56px de altura, fundo creme, linha fina embaixo. Pílulas de 40px (borda dourada de 1px, fundo creme, texto marrom #6B4423, Lato 14px, ícone dourado): Chás · Temperos · Kits e Presentes · Bastidores · Nossa História. Rola para o lado com o dedo, sem barra de rolagem; um script ajusta a folga das pílulas para a última visível aparecer cortada (sinal de que tem mais). A página atual fica preenchida (fundo dourado, texto branco); nas páginas de produto, a categoria do produto fica ativa.
- **Menu aberto (☰):** cada link com ícone dourado à esquerda e uma frase curta embaixo (Lato 13px): Chás "Blends para chimarrão e infusão" · Temperos "Uma nova expressão de sabor" · Kits e Presentes "Para surpreender quem você ama" · Bastidores & Dicas "Como fazemos e como usar" · Nossa História "Quem dá vida à Luméa" · Contato "Fale com a gente". No fim, botão dourado "Pedir pelo WhatsApp".
- **Ícone do carrinho** (sacola) no canto superior direito do menu, ao lado do ☰, com bolinha dourada mostrando a quantidade de itens (só aparece quando há item).
- **Botão flutuante de WhatsApp** fixo no canto inferior direito em todas as páginas (fica escondido enquanto o carrinho ou a janela de sugestões estão abertos).

### Página inicial (nesta ordem)
1. **Faixa no topo** (fundo #3B2414, texto creme): "🎄 Kit de Natal Luméa: garanta o seu pelo WhatsApp"
2. **Banner em carrossel** (3 slides, automático a cada 5s, com bolinhas e arrastar com o dedo):
   - Chás: "Chás artesanais para chimarrão e infusão" / botão "Conhecer os chás"
   - Temperos: "Seu churrasco merece Luméa" / botão "Conhecer os temperos"
   - Kit de Natal: "Um carinho para presentear" / botão "Quero um kit"
   - No celular, o banner tem no máximo 45% da altura da tela, para os atalhos aparecerem sem rolar.
   - Logo abaixo do banner, um espaço branco com o subtítulo "Frutas, flores, ervas e especiarias em combinações autorais, feitas à mão com carinho." e os botões "Pedir pelo WhatsApp" e "Conhecer os blends".
   - **"O que você procura?"**: 4 atalhos em uma fileira (círculo de 64px kraft com ícone dourado + nome em Lato 13px): Chás · Temperos · Kits · Bastidores.
3. **Produtos em destaque** (carrossel de cards)
4. **Apresentação:** "Combinações autorais criadas para *surpreender*" + parágrafo curto
5. **Categorias:** Chás ("Blends autorais para chimarrão e infusão.") / Temperos ("Uma nova expressão de sabor.") / Kits e Presentes ("Para surpreender quem você ama.")
6. **Do ingrediente à sua *cuia*:** carrossel automático (4s) com as 5 etapas (textos na seção 7)
7. **Os mais amados** (carrossel de cards)
8. **Uma marca feita de *cuidado*, ingrediente por ingrediente:** história + foto da criadora + botão "Conheça nossa história"
9. **A Luméa na rotina de quem já *provou*:** carrossel automático de depoimentos (5s)
10. **Perguntas frequentes** (acordeão)
11. **Selos de confiança** (4 ícones dourados)
12. **Siga @lumea.blends:** grade de 4 fotos com link para o Instagram
13. **Frase de fechamento:** "Que cada gole seja um momento de pausa, sabor e bem-estar."
14. **Rodapé:** logo, "Combinações autorais criadas para surpreender", links, perguntas frequentes, WhatsApp, Instagram, região de entrega, formas de pagamento, © Luméa Blends

### Páginas de categoria: Chás / Temperos / Kits e Presentes
Mesma estrutura da categoria da Serena: trilha de navegação, título, contagem, ordenação, filtros (tamanho e preço), grade de cards e "Mostrar mais".

### Card de produto
Foto, nome em Pinyon Script dourado, ingredientes em uma linha, "a partir de R$ X", seletor de tamanho e botão com ícone de sacola + **"Adicionar"** (uma linha só), que adiciona o produto no tamanho escolhido.

### Página de produto
Galeria de fotos, nome, ingredientes, sensação/sabor, como usar no chimarrão e na infusão, seletor de tamanho com preço, botão "Adicionar ao carrinho", vídeo de uso (quando houver) e "Você também vai gostar".

### Carrinho (finaliza no WhatsApp)
- Código: `src/components/Carrinho.astro` (janelas e comportamento) e `src/data/carrinho.js` (preço em R$, mensagem do pedido, sugestões).
- Se o mesmo produto no mesmo tamanho já estiver no carrinho, aumenta a quantidade em vez de duplicar.
- **Janela "Adicionado!"** (sobe de baixo, compacta, no máximo 60% da tela): ✓ "Adicionado!" + X (40px); o produto em uma linha (miniatura de 56px, nome e tamanho); "Combina com *você*" com 2 sugestões lado a lado em mini cards (miniatura, nome e botão "+"); botão "Ver carrinho" e o link de texto "Continuar comprando". Fecha no X, tocando fora ou arrastando para baixo.
- **Sugestões:** NUNCA sugerir produto que já está no carrinho; se não sobrar nenhuma, a seção "Combina com você" some. Regra: chá → outro chá + um tempero; tempero → outro tempero + um chá; kit → os mais amados. A ordem de preferência fica no campo `sugestoes` de cada produto em `produtos.json`.
- **Preço não cadastrado:** a linha de preço simplesmente não aparece (cards, sugestões e carrinho); nada de "Preço a definir". No carrinho, se nenhum item tiver preço, no lugar do total aparece "Os valores serão confirmados pela Luméa no WhatsApp." Quando os preços forem cadastrados em `produtos.json`, tudo volta a aparecer sozinho.
- **Painel "Seu carrinho"** (entra pela direita, tela cheia no celular): itens com − / + / lixeira, campos opcionais (nome, bairro e cidade, entrega ou retirada, observação), total fixo embaixo e botão "Comprar pelo WhatsApp".
- Depois de abrir o WhatsApp o carrinho **não** é esvaziado sozinho: aparece "Pedido enviado? Limpar carrinho".
- O carrinho fica salvo no navegador (localStorage, chave `lumea-carrinho-v1`).

### Bastidores & Dicas
Galeria de vídeos verticais (formato Reels) com dois filtros: "Como fazemos" (processo) e "Como usar" (tutoriais e receitas).

### Nossa História
História da marca, quem cria os blends, por que tudo é feito à mão, valores e parcerias.

### Contato
WhatsApp, Instagram, região de entrega e perguntas frequentes.

---

## 7. Identidade visual e textos (Fase 2)

### Cores
| Nome | Hex | Uso |
|---|---|---|
| Creme | #F5EDE0 | fundos principais |
| Kraft | #D9C3A0 | fundos secundários, bolinhas inativas |
| Marrom madeira | #6B4423 | textos, seções de destaque |
| Marrom escuro | #3B2414 | faixa do topo, card escuro, degradê |
| Dourado | #B8924A | botões, destaques, ícones, ornamentos |
| Verde folha | #7A8B5C | SOMENTE pequenos detalhes de folhas |

### Tipografia
- **Títulos:** Cormorant Garamond
- **Textos:** Lato
- **Destaque:** Pinyon Script, sempre dourado #B8924A, usado SÓ em: nomes de blends e temperos, e UMA palavra por título de seção (ex.: "Do ingrediente à sua *cuia*", "O que vai acompanhar o seu *dia*?", "Um *carinho* para presentear").
- **Rótulos acima dos títulos:** Lato, dourado, maiúsculas, `letter-spacing: 0.2em`.
- Evitar palavra sozinha na última linha dos títulos (`text-wrap: balance`).

### Banner
- Degradê da **esquerda para a direita** por cima da foto:
  `linear-gradient(to right, rgba(59,36,20,0.90) 0%, rgba(59,36,20,0.60) 35%, rgba(59,36,20,0.15) 65%, rgba(59,36,20,0) 85%)`
  No celular, um pouco mais forte: `linear-gradient(to right, rgba(59,36,20,0.90) 0%, rgba(59,36,20,0.70) 50%, rgba(59,36,20,0.25) 100%)`
- Brilho dourado suave no canto superior direito (luz de fim de tarde):
  `radial-gradient(circle at 85% 15%, rgba(232,190,120,0.35) 0%, rgba(232,190,120,0) 45%)`
- Título à esquerda, em Cormorant Garamond creme: 32px no celular e 56px no computador.

### Acabamentos
- Textura sutil de papel kraft nos fundos creme (opacidade de 4% a 6%).
- Ramos de folhas finos em dourado como divisores e ornamentos discretos.
- Botões arredondados (999px), com leve elevação e sombra dourada no hover.
- Cards com raio de 16px e sombra suave `rgba(59,36,20,0.08)`.
- Animação suave de aparecer ao rolar (fade-in subindo 20px, 0.6s).
- A marca tem luz quente, dourada e de fim de tarde. Nada de visual frio ou chapado.

### Etapas do processo
1. **Escolha dos ingredientes:** "Selecionamos frutas, flores, ervas e especiarias uma a uma, só o que está no ponto certo."
2. **Preparo e secagem:** "Cortamos e secamos com paciência, para preservar cor, aroma e sabor."
3. **Mistura feita à mão:** "Cada blend é combinado à mão, em pequenos lotes, na medida certa."
4. **Degustação no chimarrão:** "Antes de chegar até você, cada combinação é provada e aprovada na cuia."
5. **Pesagem e embalagem kraft:** "Pesamos, embalamos e lacramos com cuidado, prontos para chegar fresquinhos."

### Selos de confiança
- "Feito à mão": em pequenos lotes
- "Ingredientes naturais": frutas, flores, ervas e especiarias
- "Entrega em [REGIÃO]"
- "Pagamento facilitado": [FORMAS DE PAGAMENTO]

### Perguntas frequentes
- Os chás são 100% naturais? [RESPOSTA]
- Para quais regiões vocês entregam? [RESPOSTA]
- Como faço meu pedido? "É só escolher o produto e o tamanho, tocar em 'Adicionar ao carrinho' e, no carrinho, em 'Comprar pelo WhatsApp'. A mensagem com o seu pedido já vai pronta, e a gente te atende pessoalmente."
- Quanto usar na cuia? [RESPOSTA]
- Como devo armazenar? [RESPOSTA]
- Qual a validade? [RESPOSTA]

### Tom de voz
Acolhedor, delicado e próximo, como uma conversa de chimarrão. Frases da própria marca para reaproveitar: "Combinações autorais criadas para surpreender", "Uma nova expressão de sabor", "Seu churrasco merece Luméa", "Leveza, equilíbrio e bem-estar", "Nosso terceiro blend chega para encantar".

### Palavras proibidas
- Não usar **"ritual"** nem **"rituais"** em nenhum lugar do site.

---

## 8. Produtos conhecidos

### Chás (blends)
| Nome | Ingredientes | Observação |
|---|---|---|
| Doce Descoberta | poejo, maçã, morango, anis-estrelado e raspas de coco | lançamento mais recente, selo "Novo" |
| Harmonia | [A DEFINIR] | |
| Manhã Serena | [A DEFINIR] | "Leveza, equilíbrio e bem-estar" |

### Luméa Temperos
Peça Marido · Páprica Defumada Premium · Cebola, Salsa e Alho · Chimichurri sem Pimenta · Tempero de Eda · Tempero Ana Maria · Tempero para Churrasco com Pimenta · Sal de Parrilla Defumado [confirmar nome]

### Kits
Kit de Natal Luméa (sacolas de presente com os produtos)

**Tamanhos e preços de todos os produtos:** [A DEFINIR]

---

## 9. WhatsApp

- Formato: `https://wa.me/5551[NOVE DÍGITOS]?text=MENSAGEM`, com a mensagem codificada por `encodeURIComponent`.
- Número: (51) 99606-8476 → `5551996068476` (em `src/data/whatsapp.js`)
- Centralize o número e as mensagens em um único arquivo de configuração.

| Botão | Mensagem |
|---|---|
| Pedir pelo WhatsApp (banner) | Oi! Vim pelo site da Luméa e quero fazer um pedido 🌿 |
| Botão flutuante | Oi! Estou no site da Luméa e queria tirar uma dúvida 🌿 |
| Ajuda para escolher | Oi! Quero ajuda pra escolher o blend ideal pra mim 🧉 |
| Depoimentos | Oi! Vi os depoimentos no site e quero conhecer os blends da Luméa ✨ |
| Kit de Natal / faixa do topo | Oi! Quero saber mais sobre o Kit de Natal e os presentes da Luméa 🎁 |
| Rodapé | Oi! Vim pelo site da Luméa e queria saber sobre os produtos e a entrega na minha cidade 🌿 |
| Carrinho ("Comprar pelo WhatsApp") | Mensagem do pedido, no formato abaixo |
| Qualquer outro | Oi! Vim pelo site da Luméa e quero saber mais 🌿 |

### Mensagem do pedido (carrinho)
Montada por `montarMensagemPedido` em `src/data/carrinho.js`, um produto por linha. Exemplos (preços só ilustrativos):

Com preço:
```
Olá, Luméa! 🌿 Quero fazer este pedido pelo site:

🛍️ *Meu pedido*
• 2x Doce Descoberta (Sachê 20g) — R$ 30,00
• 1x Pega Marido (Pote 100g) — R$ 18,00

💰 *Total: R$ 48,00*

👤 Nome: Maria
📍 Bairro/Cidade: Centro, Porto Alegre
🚚 Entrega
📝 Obs.: é para presente
```

Sem preço:
```
🛍️ *Meu pedido*
• 1x Doce Descoberta (Sachê 20g)
• 1x Pega Marido (Pote 100g)

Valores a confirmar 🌿
```

- Preços no formato brasileiro (R$ 15,00); o valor da linha é quantidade × preço.
- Se só alguns itens tiverem preço: o preço aparece só neles e a mensagem termina com "💰 *Total parcial: R$ X,XX* + itens a confirmar".
- As linhas de nome, bairro/cidade, entrega/retirada e observação ficam no fim e só aparecem se a pessoa preencheu.

---

## 10. Regras de conteúdo (importante)

- **Nunca inventar** preços, produtos, ingredientes, depoimentos, números ou endereços. Onde faltar informação, use `[A DEFINIR]` ou um espaço reservado visível.
- **Nunca usar imagens geradas por IA** de produtos. Só fotos reais da Luméa; enquanto não houver, use espaço reservado com "Foto em breve".
- **Nenhuma foto repetida** na mesma página.
- Os depoimentos só entram com falas reais de clientes. Até lá, a seção fica com espaços reservados claramente provisórios.

---

## 11. Pendências (material que ainda falta receber)

- [ ] Logo em PNG com fundo transparente — quando chegar, trocar o favicon (`public/favicon*.png`, `public/favicon.svg`) e a imagem de compartilhamento (`public/images/og-image.png`), que hoje são provisórios (um "L" em Pinyon Script dourado sobre fundo marrom escuro, e uma tela só de texto, respectivamente).
- [ ] Foto horizontal real de todos os produtos (banner)
- [ ] Fotos dos temperos e do Kit de Natal
- [ ] Foto da criadora
- [ ] Fotos de cada uma das 5 etapas do processo
- [ ] Vídeos de bastidores e de como usar
- [ ] Ingredientes do Harmonia e do Manhã Serena
- [ ] Tamanhos e preços de todos os produtos
- [x] Número do WhatsApp confirmado: (51) 99606-8476
- [ ] Região de entrega e formas de pagamento
- [ ] Respostas das perguntas frequentes
- [ ] Depoimentos reais de clientes
- [ ] Domínio próprio (se houver); hoje o site está em https://lumeablends.vercel.app
