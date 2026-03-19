let expressao = "";
const visor = document.querySelector('.visor');

function digitar(valor) {
    expressao += valor;
    visor.innerText = expressao;
}

function limpar() {
    expressao = "";
    visor.innerText = "0";
}

function calcular() {
    try {
        expressao = eval(expressao).toString();
        visor.innerText = expressao;
    } catch (e) {
        visorElemento.innerText = "Erro";
        expressao = "";
    }
}