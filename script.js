const perguntas = [
    {
        texto: "Com que frequência você pratica atividades físicas?",
        opcoes: [
            { texto: "Nunca", pontos: 0 },
            { texto: "1-2 dias por semana", pontos: 1 },
            { texto: "3-4 dias por semana", pontos: 2 },
            { texto: "5 ou mais dias por semana", pontos: 3 }
        ]
    },
    {
        texto: "Quanto tempo você se exercita em um dia típico?",
        opcoes: [
            { texto: "Menos de 30 minutos", pontos: 0 },
            { texto: "30 a 60 minutos", pontos: 1 },
            { texto: "Mais de 60 minutos", pontos: 2 }
        ]
    },
    {
        texto: "Nos últimos 7 dias, quantos dias você fez 60 minutos de atividade física?",
        opcoes: [
            { texto: "0 dias", pontos: 0 },
            { texto: "1-2 dias", pontos: 1 },
            { texto: "3-4 dias", pontos: 2 },
            { texto: "5-6 dias", pontos: 3 },
            { texto: "7 dias", pontos: 4 }
        ]
    },
    {
        texto: "Quantas horas por dia você passa em frente a telas para lazer?",
        opcoes: [
            { texto: "Menos de 1 hora", pontos: 3 },
            { texto: "1 a 2 horas", pontos: 2 },
            { texto: "3 a 4 horas", pontos: 1 },
            { texto: "5 ou mais horas", pontos: 0 }
        ]
    },
    {
        texto: "Quanto tempo você passa sentado em um dia de semana?",
        opcoes: [
            { texto: "Menos de 4 horas", pontos: 3 },
            { texto: "4 a 6 horas", pontos: 2 },
            { texto: "6 a 8 horas", pontos: 1 },
            { texto: "Mais de 8 horas", pontos: 0 }
        ]
    }
];

let indice = 0;
let total = 0;

function iniciarQuiz() {
    document.getElementById("intro").classList.add("hidden");
    document.getElementById("quiz").classList.remove("hidden");
    carregarPergunta();
}

function carregarPergunta() {
    const p = perguntas[indice];
    document.getElementById("pergunta").innerText = p.texto;
    document.getElementById("progresso").innerText =
        `Pergunta ${indice + 1} de ${perguntas.length}`;

    const opcoes = document.getElementById("opcoes");
    opcoes.innerHTML = "";

    p.opcoes.forEach((opcao, i) => {
        opcoes.innerHTML += `
            <label>
                <input type="radio" name="opcao" value="${opcao.pontos}">
                ${opcao.texto}
            </label>
        `;
    });
}

function proximaPergunta() {
    const selecionada = document.querySelector('input[name="opcao"]:checked');

    if (!selecionada) {
        alert("Selecione uma opção para continuar.");
        return;
    }

    total += parseInt(selecionada.value);
    indice++;

    if (indice < perguntas.length) {
        carregarPergunta();
    } else {
        mostrarResultado();
    }
}

function mostrarResultado() {
    document.getElementById("quiz").classList.add("hidden");
    document.getElementById("resultadoCard").classList.remove("hidden");

    const resultado = document.getElementById("resultado");

    if (total <= 6) {
        resultado.innerText =
            "🔴 Alto risco: hábitos sedentários aumentam significativamente o risco de AVC e infarto em jovens.";
    } else if (total <= 10) {
        resultado.innerText =
            "🟠 Risco moderado: você pratica alguma atividade física, mas ainda passa muito tempo sedentário.";
    } else {
        resultado.innerText =
            "🟢 Baixo risco: seus hábitos estão mais alinhados às recomendações de saúde.";
    }
}
