class FormularioEstudante {
    constructor() {
        this.formulario = document.getElementById('formulario-01');
        this.mensagemErro = document.querySelector('.mensagem');
        this.init();
    }

    init() {
        if (this.formulario) {
            this.formulario.addEventListener('submit', (evento) => this.handleSubmit(evento));
            this.configurarValidacoes();
        }
    }

    // Arrow function para manter o escopo do 'this'
    calcularMedia = (notas) => {
        const soma = notas.reduce((acc, nota) => acc + nota, 0);
        return notas.length > 0 ? soma / notas.length : 0;
    }

    obterAprovacao = (notas) => {
        const media = this.calcularMedia(notas);
        const condicao = media >= 8 ? "aprovado" : "reprovado";
        return `Média: ${media.toFixed(1)} - Resultado: ${condicao}`;
    }

    handleSubmit(evento) {
        evento.preventDefault();
        
        if (this.formulario.classList.contains('erro')) return false;

        const dados = new FormData(this.formulario);
        const notas = [];

        for (let valor of dados.values()) {
            // Regex melhorada para aceitar apenas números
            const numero = valor.match(/^\d+$/) ? Number(valor) : NaN;
            if (!isNaN(numero)) notas.push(numero);
        }

        document.getElementById('resultado').innerHTML = this.obterAprovacao(notas);
    }

    configurarValidacoes() {
        // Seleciona e aplica validação usando Arrow Functions
        document.querySelectorAll('input.obrigatorio').forEach(campo => {
            campo.addEventListener('focusout', (e) => this.validarGeral(e.target));
        });

        document.querySelectorAll('input.numero').forEach(campo => {
            campo.addEventListener('focusout', (e) => this.validarNumerico(e.target));
        });
    }

    validarGeral(elemento) {
        if (elemento.value === "") {
            this.exibirErro(elemento, "Verifique os campos em vermelho");
        } else {
            this.limparErro(elemento);
        }
    }

    validarNumerico(elemento) {
        const valor = elemento.value;
        // Regex simplificada para validar nota entre 0 e 10
        if (valor !== "" && valor >= 0 && valor <= 10) {
            this.limparErro(elemento);
        } else {
            this.exibirErro(elemento, "Nota deve ser entre 0 e 10");
        }
    }

    exibirErro(elemento, msg) {
        this.mensagemErro.innerHTML = msg;
        elemento.classList.add('erro');
        elemento.parentNode.classList.add('erro');
    }

    limparErro(elemento) {
        this.mensagemErro.innerHTML = "";
        elemento.classList.remove('erro');
        elemento.parentNode.classList.remove('erro');
    }
}

// Inicializa a classe
const app = new FormularioEstudante();