const num1 = document.querySelector("#moeda");
const resultado = document.querySelector("#resultado");
const dolar = document.querySelector("#btnDolar");
const libra = document.querySelector("#btnLibra");
const euro = document.querySelector("#btnEuro");
const limpar = document.querySelector("#btnLimpar");



function Dolar() {
    let moeda;
    let resConversao;
    let cotacao = 5.42;

    if (validarEntradas() === true) {
        moeda = Number(num1.value)
        resConversao = moeda / cotacao;
        exibirResultado(resConversao)
    } else {

    }
}

function Libra() {
    let moeda;
    let resConversao;
    let cotacao = 6.87;

    if (validarEntradas() === true) {
        moeda = Number(num1.value)
        resConversao = moeda / cotacao;
        exibirResultado(resConversao)
    } else {

    }
}

function Euro() {
    let moeda;
    let resConversao;
    let cotacao = 5.92;

    if (validarEntradas() === true) {
        moeda = Number(num1.value);
        resConversao = moeda / cotacao;
        exibirResultado(resConversao);
        limparCampos(num1.value & resConversao);
    } else {

    }
}

function limparCampos() {
    num1.value = "";
    resultado.innerHTML = "";
}

function validarEntradas() { //sem parâmetro e com retorno
    if (isNaN(num1.value)) { //com parâmetro e com retorno
        return false
    } else {
        return true
    }
}

function exibirResultado(valor) {
    resultado.innerHTML = resultado.value = valor.toFixed(2);
}

dolar.addEventListener("click", Dolar);
libra.addEventListener("click", Libra);
euro.addEventListener("click", Euro);
limpar.addEventListener("click", Limpar);