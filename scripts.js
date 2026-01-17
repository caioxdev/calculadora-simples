const visor = document.getElementById("valor-atual");
const botoes = document.querySelectorAll(".botoes button");

let visorTexto = "";
let calculo = "";

botoes.forEach((botao) => {
  botao.onclick = () => {
    const valor = botao.textContent.trim();

    switch (valor) {
      case "C":
      case "CE":
        visorTexto = "";
        calculo = "";
        visor.textContent = "0";
        break;

      case "⌫":
        visorTexto = visorTexto.slice(0, -1);
        calculo = calculo.slice(0, -1);
        visor.textContent = visorTexto || "0";
        break;

      case "=":
        try {
          visorTexto = eval(calculo).toString();
          calculo = visorTexto;
          visor.textContent = visorTexto;
        } catch {
          visor.textContent = "Erro";
          visorTexto = "";
          calculo = "";
        }
        break;

      case "X":
        visorTexto += " X ";
        calculo += "*";
        visor.textContent = visorTexto;
        break;

      case "÷":
        visorTexto += " ÷ ";
        calculo += "/";
        visor.textContent = visorTexto;
        break;

      case ",":
        visorTexto += ",";
        calculo += ".";
        visor.textContent = visorTexto;
        break;

      default:
        visorTexto += valor;
        calculo += valor;
        visor.textContent = visorTexto;
    }
  };
});
