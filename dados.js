// Dados do cardápio Rei Burguer's.
// Estrutura: MENU > seções (abas) > grupos > itens.
// n = nome, d = descrição, p = preço, c = nome que aparece no pedido (opcional)
const WHATSAPP = "5511914223151";
const INSTAGRAM = "reiburguer_s";

const MENU = [
  {
    id: "burguers", nome: "Hambúrgueres",
    grupos: [
      { nome: "Premium", itens: [
        { n: "Castelo Burguer", d: "Pão brioche, 3 hambúrgueres de 100g, molho da casa, queijo fatiado, cebola caramelizada, bacon e cheddar.", p: 50 },
        { n: "Pira Bom Burguer", d: "Pão brioche, hambúrguer de 160g, queijo, bacon crocante, molho da casa e catupiry empanado.", p: 44 },
        { n: "Sugestão do Rei", d: "Pão brioche, 02 hambúrgueres de 160g, queijo, bacon, molho da casa e picles.", p: 42 },
      ]},
      { nome: "Favoritos", itens: [
        { n: "Torre Burguer", d: "Pão brioche, hambúrguer de 160g, queijo, cheddar, molho da casa, bacon picadinho crocante e acompanhamento de fritas 100g.", p: 42 },
        { n: "Onion Burguer", d: "Pão brioche, hambúrguer de 160g, molho da casa, anéis de cebola crocantes, bacon e alho frito.", p: 36 },
        { n: "Alteza Burguer", d: "Pão brioche, hambúrguer de 160g, queijo cremoso, muçarela, brócolis e bacon picadinho crocante.", p: 35 },
        { n: "Crispy Burguer", d: "Pão brioche, hambúrguer de 160g, molho da casa, queijo cremoso, crispy de couve e bacon crocante.", p: 35 },
        { n: "Costela Bacon", d: "Pão brioche, hambúrguer de costela de 160g, molho da casa, queijo, bacon fatiado e cebola caramelizada.", p: 34 },
        { n: "Cheddar Furioso", d: "Pão brioche, hambúrguer de 160g, molho da casa, cheddar cremoso, queijo fatiado e cebola caramelizada.", p: 32 },
        { n: "Smash Burguer", d: "Pão brioche, hambúrguer de 100g, molho da casa, queijo e alface.", p: 25 },
      ]},
      { nome: "Clássicos do Rei", itens: [
        { n: "Triplo Rei", d: "Pão brioche, 3 hambúrgueres de 100g, molho da casa, cebola crua, queijo, alface e tomate.", p: 44 },
        { n: "Duplo Rei", d: "Pão brioche, 2 hambúrgueres de 100g, molho da casa, cebola crua, queijo, alface e tomate.", p: 35 },
        { n: "Clássico", d: "Pão brioche, hambúrguer de 100g e queijo fatiado.", p: 16 },
      ]},
    ],
  },
  {
    id: "porcoes", nome: "Porções",
    grupos: [
      { nome: "Porções", itens: [
        { n: "Fritas do Reino", d: "Batata frita crocante, cupim desfiado suculento e queijo cremoso derretido (serve 1-2 pessoas).", p: 50 },
        { n: "Anéis de Cebola", d: "Anéis de cebola empanados, sequinhos e crocantes.", p: 30 },
        { n: "Fritas Rústicas", d: "Batata rústica crocante.", p: 30 },
      ]},
      { nome: "Fritas Reais", itens: [
        { n: "Grande (500g)", c: "Fritas Reais Grande (500g)", p: 27 },
        { n: "Média (350g)", c: "Fritas Reais Média (350g)", p: 20 },
        { n: "Pequena (200g)", c: "Fritas Reais Pequena (200g)", p: 10 },
      ]},
    ],
  },
  {
    id: "adicionais", nome: "Adicionais",
    grupos: [
      { nome: "Quer mais hambúrguer? Carne extra", itens: [
        { n: "100g", c: "Carne extra 100g", p: 8 },
        { n: "160g", c: "Carne extra 160g", p: 12 },
        { n: "200g", c: "Carne extra 200g", p: 14 },
      ]},
      { nome: "Adicionais de hambúrguer", itens: [
        { n: "Anéis de cebola", c: "Adicional: anéis de cebola", p: 5 },
        { n: "Bacon", c: "Adicional: bacon", p: 5 },
        { n: "Cheddar", c: "Adicional: cheddar", p: 5 },
        { n: "Queijo cremoso", c: "Adicional: queijo cremoso", p: 5 },
        { n: "Picles", c: "Adicional: picles", p: 5 },
      ]},
      { nome: "Adicionais de porção", itens: [
        { n: "Cheddar & Bacon", c: "Adicional de porção: cheddar & bacon", p: 9 },
      ]},
    ],
  },
  {
    id: "bebidas", nome: "Bebidas", nota: "Trabalhamos apenas com lata.",
    grupos: [
      { nome: "Bebidas", itens: [
        { n: "Coca-Cola lata", p: 7 },
        { n: "Coca-Cola Zero lata", p: 7 },
        { n: "Demais refrigerantes lata", p: 6 },
        { n: "Suco lata", p: 8 },
        { n: "Água", p: 4 },
      ]},
    ],
  },
];

// Ingredientes que rolam na faixa da página
const FAIXA = ["Pão brioche", "Blend de 100g e 160g", "Bacon crocante", "Cheddar cremoso", "Cebola caramelizada", "Molho da casa", "Catupiry empanado", "Crispy de couve", "Fritas do Reino"];

// t = taxa de entrega. ATENÇÃO: lista herdada da Vitorelli; ajustar para a área do Rei Burguer's.
const BAIRROS = [
  { n: "Centro", t: 3 },
  { n: "Chácara Boavista", t: 3 },
  { n: "Green Hills", t: 10 },
  { n: "Jd. Bom Jesus", t: 3 },
  { n: "Morro Branco", t: 5 },
  { n: "Parque das Avencas", t: 3 },
  { n: "Paiol / Km 50", t: 5 },
  { n: "Sidartha", t: 15 },
  { n: "Gaivota", t: 10 },
  { n: "Vila Nova", t: 3 },
  { n: "Cristal Parque", t: 15 },
];
