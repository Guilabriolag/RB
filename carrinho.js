:root {
  --bg: #130f0d;
  --card: #211b16;
  --linha: #372f28;
  --txt: #f6efe4;
  --mudo: #b8ab9b;
  --molho: #d93a26;
  --queijo: #f2b134;
  --zap: #25a855;
  --raio: 16px;
}
[hidden] { display: none !important; }
* { margin: 0; padding: 0; box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
body { background: var(--bg); color: var(--txt); font-family: "Montserrat", sans-serif; padding-bottom: 120px; }
body.travado { overflow: hidden; }
button, input, select { font: inherit; color: inherit; }
button { cursor: pointer; border: 0; background: none; }
:focus-visible { outline: 3px solid var(--queijo); outline-offset: 2px; }

.fundo {
  position: fixed; inset: 0; z-index: -1;
  background: radial-gradient(120% 60% at 50% 0%, #2b1d12 0%, var(--bg) 70%);
}

/* Topo */
.topo { display: flex; align-items: center; gap: 14px; padding: calc(18px + env(safe-area-inset-top)) 18px 14px; }
.logo { width: 64px; height: 64px; object-fit: contain; }
.topo h1 { font-family: "Fraunces", serif; font-weight: 800; font-size: 2.2rem; line-height: 1; letter-spacing: .5px; }
.topo p { color: var(--mudo); font-size: .8rem; margin-top: 4px; }

/* Controles fixos no topo ao rolar */
.controles { position: sticky; top: 0; z-index: 50; padding: 8px 14px 10px; background: rgba(19,15,13,.94); backdrop-filter: blur(10px); border-bottom: 1px solid var(--linha); }
.tabs { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; padding-bottom: 8px; }
.tabs::-webkit-scrollbar { display: none; }
.tab { flex: 1 0 auto; padding: 11px 18px; border-radius: 999px; background: var(--card); border: 1px solid var(--linha); font-weight: 800; font-size: .9rem; transition: background .2s, transform .15s; }
.tab:active { transform: scale(.96); }
.tab.active { background: var(--molho); border-color: var(--molho); }

.linha-ctrl { display: flex; gap: 8px; }
#busca { flex: 1; min-width: 0; padding: 0 14px; border-radius: 12px; border: 1px solid var(--linha); background: var(--card); font-size: .85rem; }
#busca::placeholder { color: var(--mudo); }


/* Lista */
.lista { padding: 14px; display: grid; gap: 10px; }
.item { display: flex; align-items: stretch; gap: 12px; padding: 16px; border-radius: var(--raio); background: var(--card); border: 1px solid var(--linha); border-left: 4px solid var(--molho); }
.item-txt { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.item h3 { font-family: "Fraunces", serif; font-weight: 600; font-size: 1.3rem; line-height: 1.15; }
.item p { color: var(--mudo); font-size: .82rem; line-height: 1.45; margin: 6px 0 10px; max-width: 60ch; }
.preco { margin-top: auto; font-weight: 800; font-size: 1.1rem; color: var(--queijo); }
.btn-add { align-self: center; flex: 0 0 auto; width: 52px; height: 52px; border-radius: 50%; background: var(--molho); font-size: 1.8rem; font-weight: 600; line-height: 1; transition: transform .15s; }
.btn-add:active { transform: scale(.88); }
.nada { text-align: center; color: var(--mudo); padding: 40px 10px; }

/* Faixa de ingredientes */
.faixa { padding: 18px 0 8px; }
.faixa-janela { overflow: hidden; }
.faixa-pista { display: flex; width: max-content; align-items: center; animation: rolar 28s linear infinite; }
@keyframes rolar { to { transform: translateX(-50%); } }

/* Barra do pedido */
.barra { position: fixed; left: 12px; right: 12px; bottom: calc(12px + env(safe-area-inset-bottom)); z-index: 90; display: flex; justify-content: space-between; align-items: center; padding: 16px 20px; border-radius: 18px; background: var(--molho); box-shadow: 0 10px 30px rgba(0,0,0,.5); font-weight: 600; }
.barra.pulo { animation: pulo .35s; }
@keyframes pulo { 40% { transform: scale(1.03); } }
.barra-esq { display: flex; align-items: center; gap: 10px; }
.badge { min-width: 28px; height: 28px; padding: 0 8px; display: grid; place-items: center; border-radius: 14px; background: #fff; color: var(--molho); font-weight: 800; font-size: .85rem; }
.barra b { font-weight: 800; }

/* Pedido (folha) */
.veu { position: fixed; inset: 0; z-index: 190; background: rgba(0,0,0,.65); opacity: 0; pointer-events: none; transition: opacity .25s; }
.veu.on { opacity: 1; pointer-events: auto; }
.folha { position: fixed; left: 0; right: 0; bottom: 0; z-index: 200; max-height: 92vh; overflow-y: auto; padding: 18px 18px calc(24px + env(safe-area-inset-bottom)); border-radius: 24px 24px 0 0; background: #1b1511; transform: translateY(105%); transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.folha.open { transform: none; }
.folha-topo { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
.folha-topo h2 { flex: 1; font-family: "Fraunces", serif; font-size: 1.6rem; }
.link { color: var(--mudo); font-size: .85rem; text-decoration: underline; }
.fechar { width: 40px; height: 40px; border-radius: 50%; background: var(--card); }

.pedido { list-style: none; }
.pedido li { display: grid; grid-template-columns: 1fr auto; gap: 6px 12px; padding: 14px 0; border-bottom: 1px solid var(--linha); }
.it-nome { font-weight: 600; font-size: .95rem; line-height: 1.3; }
.it-preco { font-weight: 800; color: var(--queijo); text-align: right; }
.qtd { grid-column: 1 / -1; display: flex; align-items: center; gap: 14px; }
.qtd button { width: 38px; height: 38px; border-radius: 50%; background: var(--card); border: 1px solid var(--linha); font-size: 1.2rem; }
.qtd b { min-width: 20px; text-align: center; }
.vazio { color: var(--mudo); padding: 24px 0; text-align: center; grid-template-columns: 1fr !important; }

.totais { margin: 14px 0; display: grid; gap: 6px; color: var(--mudo); font-size: .9rem; }
.totais div { display: flex; justify-content: space-between; }
.totais .total { color: var(--txt); font-weight: 800; font-size: 1.3rem; padding-top: 8px; border-top: 1px solid var(--linha); }

.entrega { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 12px; }
.opcao { padding: 20px 10px; border-radius: var(--raio); background: var(--card); border: 2px solid var(--linha); font-weight: 800; }
.opcao.active { background: var(--molho); border-color: var(--molho); }
.campos { display: grid; gap: 10px; margin-bottom: 10px; }
.campos input, .campos select { width: 100%; padding: 17px 16px; border-radius: 12px; border: 1px solid var(--linha); background: var(--card); font-size: 1rem; }
.enviar { width: 100%; margin-top: 8px; padding: 20px; border-radius: var(--raio); background: var(--zap); font-weight: 800; font-size: 1.1rem; }

/* Aviso rápido */
.toast { position: fixed; left: 50%; bottom: calc(96px + env(safe-area-inset-bottom)); z-index: 300; max-width: 88%; padding: 12px 18px; border-radius: 12px; background: var(--txt); color: #1a1410; font-weight: 600; font-size: .85rem; transform: translate(-50%, 20px); opacity: 0; pointer-events: none; transition: .25s; }
.toast.on { opacity: 1; transform: translate(-50%, 0); }

@media (min-width: 700px) {
  .lista, .controles, .topo { max-width: 760px; margin-left: auto; margin-right: auto; }
  .folha { max-width: 560px; margin: 0 auto; }
  .barra { max-width: 560px; margin: 0 auto; }
}
@media (prefers-reduced-motion: reduce) {
  .faixa-pista { animation: none; }
  * { transition: none !important; }
}

/* Grupos e itens do Rei Burguer's */
.grupo { font-family: "Fraunces", serif; font-weight: 800; font-size: 1.15rem; color: var(--queijo); margin: 14px 2px 0; display: flex; align-items: center; gap: 12px; }
.grupo::after { content: ""; flex: 1; height: 1px; background: var(--linha); }
.grupo:first-child { margin-top: 0; }
.item { border-left-color: var(--queijo); }
.item.simples { padding: 14px 16px; }
.item.simples h3 { font-size: 1.1rem; }
.item.simples .preco { margin-top: 4px; }
.nota { text-align: center; color: var(--mudo); font-size: .8rem; padding: 6px 0; }
.faixa-pista span { margin: 0 22px; font-family: "Fraunces", serif; font-size: 1.05rem; color: var(--mudo); white-space: nowrap; }
.faixa-pista span::before { content: "♛"; color: var(--queijo); margin-right: 22px; }
.rodape { display: flex; justify-content: center; gap: 22px; flex-wrap: wrap; padding: 10px 18px 20px; font-size: .85rem; }
.rodape a { color: var(--mudo); text-decoration: underline; text-underline-offset: 3px; }
@media (min-width: 700px) { .rodape { max-width: 760px; margin: 0 auto; } }
#busca { min-height: 46px; }

/* Gameplay em tela cheia */
.jogar { width: 100%; margin-top: 10px; padding: 16px; border-radius: var(--raio); background: var(--card); border: 2px solid var(--queijo); color: var(--queijo); font-weight: 800; font-size: 1rem; }
.jogo { position: fixed; inset: 0; z-index: 400; background: #111216; display: flex; flex-direction: column; }
.jogo-topo { flex: 0 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: calc(8px + env(safe-area-inset-top)) 12px 8px; background: #1b1511; border-bottom: 1px solid var(--linha); }
.jogo-topo b { font-family: "Fraunces", serif; color: var(--queijo); font-size: 1.1rem; }
.jogo-topo button { padding: 10px 14px; border-radius: 12px; background: var(--molho); font-weight: 800; font-size: .85rem; }
.jogo iframe { flex: 1 1 auto; width: 100%; border: 0; background: #111216; }
