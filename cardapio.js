// Cardápio: abas, grupos e busca. O carrinho fica em carrinho.js.
let secao = MENU[0].id;
let busca = "";

const semAcento = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function selecionarSecao(id) {
  secao = id;
  busca = "";
  $("busca").value = "";
  document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.sec === id));
  desenhar();
}

function desenhar() {
  const q = semAcento(busca);
  // Com busca, procura em todas as seções; sem busca, mostra só a aba atual.
  const secoes = q ? MENU : MENU.filter((s) => s.id === secao);
  let html = "";
  secoes.forEach((s) => s.grupos.forEach((g, gi) => {
    const itens = g.itens
      .map((it, ii) => ({ it, ii }))
      .filter(({ it }) => !q || semAcento(it.n + " " + (it.d || "") + " " + g.nome).includes(q));
    if (!itens.length) return;
    html += `<h2 class="grupo">${g.nome}</h2>` + itens.map(({ it, ii }) => `
      <article class="item${it.d ? "" : " simples"}">
        <div class="item-txt">
          <h3>${it.n}</h3>
          ${it.d ? `<p>${it.d}</p>` : ""}
          <span class="preco">${dinheiro(it.p)}</span>
        </div>
        <button class="btn-add" data-k="${s.id}|${gi}|${ii}" aria-label="Adicionar ${it.n}">+</button>
      </article>`).join("");
  }));
  const atual = MENU.find((s) => s.id === secao);
  if (!q && atual.nota) html += `<p class="nota">${atual.nota}</p>`;
  $("sabores").innerHTML = html || '<p class="nada">Nada encontrado. Tente outro nome ou ingrediente.</p>';
}

function escolher(k) {
  const [sid, gi, ii] = k.split("|");
  const it = MENU.find((s) => s.id === sid).grupos[Number(gi)].itens[Number(ii)];
  Carrinho.add({ id: `${sid}-${gi}-${ii}`, nome: it.c || it.n, preco: it.p });
}

function iniciar() {
  $("abas").innerHTML = MENU.map((s) => `<button class="tab" data-sec="${s.id}">${s.nome}</button>`).join("");
  document.querySelectorAll(".tab").forEach((b) => (b.onclick = () => selecionarSecao(b.dataset.sec)));
  $("busca").oninput = (e) => { busca = e.target.value; desenhar(); };
  $("sabores").onclick = (e) => {
    const b = e.target.closest(".btn-add");
    if (b) escolher(b.dataset.k);
  };

  // Faixa de ingredientes (texto), duplicada para o loop ficar contínuo
  const pista = document.querySelector(".faixa-pista");
  pista.innerHTML = FAIXA.map((t) => `<span>${t}</span>`).join("");
  pista.innerHTML += pista.innerHTML;

  $("insta").href = `https://instagram.com/${INSTAGRAM}`;
  $("insta").textContent = "@" + INSTAGRAM;
  $("zap").href = `https://wa.me/${WHATSAPP}`;

  Carrinho.iniciar();
  selecionarSecao(MENU[0].id);
}

iniciar();
