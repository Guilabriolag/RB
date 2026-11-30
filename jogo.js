// Gameplay dentro do cardápio: abre o jogo em tela cheia, na mesma página.
// O iframe só carrega ao abrir e é esvaziado ao fechar (para o jogo parar e o pedido continuar intacto).
(() => {
  const JOGO = "garcom.html";
  const caixa = $("jogo"), frame = $("jogo-frame");

  function abrir() {
    frame.src = JOGO;
    caixa.hidden = false;
    document.body.classList.add("travado");
  }
  function fechar() {
    caixa.hidden = true;
    frame.src = "about:blank";
    // mantém o carrinho aberto por baixo; só libera a rolagem se ele estiver fechado
    if (!$("carrinho").classList.contains("open")) document.body.classList.remove("travado");
  }

  $("btn-jogo").onclick = abrir;
  $("jogo-fechar").onclick = fechar;
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !caixa.hidden) fechar(); });
})();
