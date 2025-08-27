function Pessoa(altura, peso) {
    if (!altura || !peso) {
        throw new Error("Altura e peso são obrigatórios");
    }

    this.altura = altura;
    this.peso = peso;
}

function Nutricionista(altura, peso) {
    Pessoa.call(this, altura, peso);
    this.imc = function () {
        return this.peso / (this.altura * this.altura);
    };

    this.classificaIMC = function () {
        var imc = this.imc();
        if (imc < 18.5) {
            return "Abaixo do peso";
        }
        if (imc >= 18.5 && imc < 24.9) {
            return "Peso normal";
        }
        if (imc >= 25 && imc < 29.9) {
            return "Sobrepeso";
        }
        if (imc >= 30 && imc < 34.9) {
            return "Obesidade Grau 1";
        }
        if (imc >= 35 && imc < 39.9) {
            return "Obesidade Grau 2";
        }
        return "Obesidade Grau 3";
    };
}

Nutricionista.prototype = Object.create(Pessoa.prototype);
Nutricionista.prototype.constructor = Nutricionista;

function renderizaResultadoIMC(nutricionista) {
    document.getElementById("imc").innerText =
        nutricionista.imc().toFixed(2) + " - " + nutricionista.classificaIMC();
    destacaLinhaTabela(nutricionista.imc());
}

function destacaLinhaTabela(imc) {
    var tabelaImc = document.getElementById('tabela-imc').getElementsByTagName('tbody')[0];
    for (var i = 0; i < tabelaImc.rows.length; i++) {
        tabelaImc.rows[i].classList.remove('destaque');
    }

    if (imc < 18.5) {
        tabelaImc.rows[0].classList.add('destaque');
    } else if (imc >= 18.5 && imc < 25) {
        tabelaImc.rows[1].classList.add('destaque');
    } else if (imc >= 25 && imc < 30) {
        tabelaImc.rows[2].classList.add('destaque');
    } else if (imc >= 30 && imc < 35) {
        tabelaImc.rows[3].classList.add('destaque');
    } else if (imc >= 35 && imc < 40) {
        tabelaImc.rows[4].classList.add('destaque');
    } else {
        tabelaImc.rows[5].classList.add('destaque');
    }
}

function actionCalcularIMCBuilder() {
    var alturaEl = document.getElementById("altura");
    var pesoEl = document.getElementById("peso");

    return function actionCalcularIMC(evt) {
        evt.preventDefault();

        var nutricionista = new Nutricionista(
            parseFloat(alturaEl.value),
            parseFloat(pesoEl.value)
        );

        renderizaResultadoIMC(nutricionista);
    }
}

window.onload = function () {
    document
        .getElementById("calcular")
        .addEventListener("click", actionCalcularIMCBuilder());
};
