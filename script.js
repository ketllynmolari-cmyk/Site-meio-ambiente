const dicas = [
  "Leve uma garrafa reutilizável e evite comprar várias garrafas descartáveis.",
  "Apague as luzes e desligue aparelhos quando não estiver usando.",
  "Use os dois lados do papel sempre que possível.",
  "Prefira caminhar, pedalar ou usar transporte coletivo em trajetos adequados.",
  "Antes de jogar algo fora, veja se pode reutilizar ou reciclar."
];

let indiceDica = 0;
const dicaBtn = document.getElementById("dicaBtn");
const dicaTexto = document.getElementById("dica");

dicaBtn.addEventListener("click", () => {
  dicaTexto.textContent = dicas[indiceDica];
  indiceDica = (indiceDica + 1) % dicas.length;
});

document.getElementById("mensagemBtn").addEventListener("click", () => {
  document.getElementById("mensagem").textContent =
    "Que bom! Uma atitude consciente de cada vez já ajuda a cuidar do planeta. 🌱";
});
