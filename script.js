let valor = 0;

const contador = document.getElementById("contador");
const aumentar = document.getElementById("aumentar");
const diminuir = document.getElementById("diminuir");
const resetar = document.getElementById("resetar");

aumentar.addEventListener("click", function () {
    valor++;
    contador.textContent = valor;
});

diminuir.addEventListener("click", function () {
    valor--;
    contador.textContent = valor;
});

resetar.addEventListener("click", function () {
    valor = 0;
    contador.textContent = valor;
});