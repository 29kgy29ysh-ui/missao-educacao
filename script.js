// ==========================================
// MISSÃO EDUCAÇÃO
// ==========================================


// ==========================================
// VARIÁVEIS
// ==========================================

let nomeJogador = "";

let pontos = 0;

let vidas = 6;

let perguntaAtual = 0;


// CORRIDA

let pontosCorrida = 0;

let lixosColetados = 0;

let posX = 50;

let posY = 50;

let podePerderVida = true;

let corridaTerminada = false;


// MOVIMENTO DOS OBSTÁCULOS

let intervaloObstaculos = null;


// ==========================================
// PERGUNTAS
// ==========================================

const perguntas = [

    {
        fase: "Matemática",
        icone: "🧮",
        pergunta: "Quanto é 27 + 36?",
        opcoes: ["53", "63", "73", "83"],
        correta: 1
    },

    {
        fase: "Matemática",
        icone: "🧮",
        pergunta: "Quanto é 84 - 37?",
        opcoes: ["47", "57", "67", "37"],
        correta: 0
    },

    {
        fase: "Matemática",
        icone: "🧮",
        pergunta: "Quanto é 12 × 8?",
        opcoes: ["86", "96", "106", "116"],
        correta: 1
    },

    {
        fase: "Matemática",
        icone: "🧮",
        pergunta: "Quanto é 144 ÷ 12?",
        opcoes: ["10", "11", "12", "14"],
        correta: 2
    },

    {
        fase: "Matemática",
        icone: "🧮",
        pergunta: "Quanto é 25 × 4 + 10?",
        opcoes: ["100", "110", "120", "130"],
        correta: 1
    },

    {
        fase: "Matemática",
        icone: "🧮",
        pergunta: "Quanto é 200 - 75 + 20?",
        opcoes: ["135", "145", "155", "165"],
        correta: 1
    },


    {
        fase: "Limpeza e Higiene",
        icone: "🧼",
        pergunta: "Qual atitude ajuda a manter as mãos limpas?",
        opcoes: [
            "Lavar as mãos com água e sabão",
            "Nunca lavar as mãos",
            "Lavar somente uma vez por semana",
            "Usar as mãos sujas para comer"
        ],
        correta: 0
    },

    {
        fase: "Limpeza e Higiene",
        icone: "🧼",
        pergunta: "Onde devemos colocar o lixo?",
        opcoes: [
            "No chão",
            "Na rua",
            "Na lixeira",
            "Na mesa"
        ],
        correta: 2
    },

    {
        fase: "Limpeza e Higiene",
        icone: "🧼",
        pergunta: "Qual atitude ajuda a cuidar dos dentes?",
        opcoes: [
            "Escovar os dentes",
            "Nunca escovar",
            "Não cuidar da higiene",
            "Não beber água"
        ],
        correta: 0
    },

    {
        fase: "Limpeza e Higiene",
        icone: "🧼",
        pergunta: "Depois de brincar, o que devemos fazer?",
        opcoes: [
            "Deixar tudo espalhado",
            "Guardar os brinquedos",
            "Jogar tudo fora",
            "Esconder os brinquedos"
        ],
        correta: 1
    },


    {
        fase: "Educação e Inclusão",
        icone: "🤝",
        pergunta: "O que significa respeitar as diferenças?",
        opcoes: [
            "Tratar todos com respeito",
            "Excluir quem é diferente",
            "Fazer brincadeiras ofensivas",
            "Não conversar"
        ],
        correta: 0
    },

    {
        fase: "Educação e Inclusão",
        icone: "🤝",
        pergunta: "Um colega precisa de ajuda. O que devemos fazer?",
        opcoes: [
            "Ignorar",
            "Rir dele",
            "Ajudar e incentivar",
            "Impedir que participe"
        ],
        correta: 2
    },

    {
        fase: "Educação e Inclusão",
        icone: "🤝",
        pergunta: "Uma escola inclusiva deve:",
        opcoes: [
            "Permitir que todos participem",
            "Excluir alguns alunos",
            "Deixar pessoas de fora",
            "Impedir atividades"
        ],
        correta: 0
    },

    {
        fase: "Educação e Inclusão",
        icone: "🤝",
        pergunta: "Qual atitude demonstra respeito?",
        opcoes: [
            "Escutar o colega",
            "Interromper sempre",
            "Zombar das diferenças",
            "Excluir alguém"
        ],
        correta: 0
    }

];


// ==========================================
// 10 TIPOS DE LIXO
// ==========================================

const tiposLixo = [

    {
        tipo: "plastico",
        nome: "Garrafa plástica",
        emoji: "🧴"
    },

    {
        tipo: "plastico",
        nome: "Copo plástico",
        emoji: "🥤"
    },

    {
        tipo: "plastico",
        nome: "Sacola plástica",
        emoji: "🛍️"
    },

    {
        tipo: "papel",
        nome: "Jornal",
        emoji: "📰"
    },

    {
        tipo: "papel",
        nome: "Caixa de papelão",
        emoji: "📦"
    },

    {
        tipo: "papel",
        nome: "Folha de papel",
        emoji: "📄"
    },

    {
        tipo: "vidro",
        nome: "Garrafa de vidro",
        emoji: "🍾"
    },

    {
        tipo: "vidro",
        nome: "Pote de vidro",
        emoji: "🫙"
    },

    {
        tipo: "metal",
        nome: "Lata de refrigerante",
        emoji: "🥫"
    },

    {
        tipo: "metal",
        nome: "Lata de alimentos",
        emoji: "🥫"
    }

];


// ==========================================
// INICIAR JOGO
// ==========================================

function iniciarJogo() {

    const campoNome =
        document.getElementById("nomeJogador");

    nomeJogador =
        campoNome.value.trim();

    if (nomeJogador === "") {

        alert("Digite seu nome para começar!");

        campoNome.focus();

        return;
    }

    pontos = 0;

    vidas = 6;

    perguntaAtual = 0;

    pontosCorrida = 0;

    lixosColetados = 0;

    podePerderVida = true;

    corridaTerminada = false;

    atualizarInterface();

    mostrarTela("jogo");

    mostrarPergunta();
}


// ==========================================
// MOSTRAR PERGUNTA
// ==========================================

function mostrarPergunta() {

    const pergunta =
        perguntas[perguntaAtual];

    document.getElementById("iconeFase").textContent =
        pergunta.icone;

    document.getElementById("nomeFase").textContent =
        pergunta.fase;

    document.getElementById("textoPergunta").textContent =
        pergunta.pergunta;

    const opcoes =
        document.getElementById("opcoes");

    opcoes.innerHTML = "";

    pergunta.opcoes.forEach(

        (opcao, indice) => {

            const botao =
                document.createElement("button");

            botao.className = "opcao";

            botao.textContent = opcao;

            botao.onclick =
                function() {
                    responder(indice);
                };

            opcoes.appendChild(botao);
        }
    );

    atualizarProgresso();
}


// ==========================================
// RESPONDER
// ==========================================

function responder(indice) {

    const pergunta =
        perguntas[perguntaAtual];

    const botoes =
        document.querySelectorAll(".opcao");

    botoes.forEach(
        botao => {
            botao.disabled = true;
        }
    );

    if (indice === pergunta.correta) {

        pontos += 10;

        botoes[indice]
            .classList.add("correta");

        document.getElementById("mensagem")
            .textContent =
            "🎉 Correto! +10 pontos!";

    } else {

        vidas--;

        botoes[indice]
            .classList.add("errada");

        botoes[pergunta.correta]
            .classList.add("correta");

        document.getElementById("mensagem")
            .textContent =
            "❌ Resposta incorreta! -1 vida.";
    }

    atualizarInterface();

    setTimeout(

        function() {

            perguntaAtual++;

            if (vidas <= 0) {

                finalizarJogo();

                return;
            }

            if (perguntaAtual >= perguntas.length) {

                iniciarCorrida();

            } else {

                mostrarPergunta();

            }

        },

        1200
    );
}


// ==========================================
// ATUALIZAR INTERFACE
// ==========================================

function atualizarInterface() {

    document.getElementById("pontos").textContent =
        pontos;

    document.getElementById("vidas").textContent =
        vidas;

    document.getElementById("vidasCorrida").textContent =
        vidas;

    document.getElementById("pontosCorrida").textContent =
        pontosCorrida;

    document.getElementById("lixosColetados").textContent =
        lixosColetados;
}


// ==========================================
// PROGRESSO
// ==========================================

function atualizarProgresso() {

    const porcentagem =
        (perguntaAtual / perguntas.length) * 100;

    document.getElementById("barraProgresso")
        .style.width =
        porcentagem + "%";
}


// ==========================================
// INICIAR CORRIDA
// ==========================================

function iniciarCorrida() {

    mostrarTela("corrida");

    posX = 50;

    posY = 50;

    podePerderVida = true;

    corridaTerminada = false;

    const jogador =
        document.getElementById("jogador");

    jogador.style.left =
        posX + "%";

    jogador.style.top =
        posY + "%";

    criarLixosAleatorios();

    iniciarMovimentoObstaculos();

    atualizarInterface();
}


// ==========================================
// CRIAR LIXOS
// ==========================================

function criarLixosAleatorios() {

    const area =
        document.getElementById("areaCorrida");

    document.querySelectorAll(".lixo")
        .forEach(
            lixo => lixo.remove()
        );

    tiposLixo.forEach(

        function(lixoInfo) {

            const lixo =
                document.createElement("div");

            lixo.className = "lixo";

            lixo.dataset.tipo =
                lixoInfo.tipo;

            lixo.textContent =
                lixoInfo.emoji;

            let x;
            let y;

            do {

                x =
                    Math.random() * 85 + 5;

                y =
                    Math.random() * 75 + 10;

            }

            while (
                localMuitoPertoDeObstaculo(x, y)
            );

            lixo.style.left =
                x + "%";

            lixo.style.top =
                y + "%";

            area.appendChild(lixo);
        }
    );
}


// ==========================================
// EVITAR LIXO NOS OBSTÁCULOS
// ==========================================

function localMuitoPertoDeObstaculo(x, y) {

    const obstaculos =
        document.querySelectorAll(".obstaculo");

    for (
        const obstaculo of obstaculos
    ) {

        const rect =
            obstaculo.getBoundingClientRect();

        const area =
            document.getElementById("areaCorrida");

        const areaRect =
            area.getBoundingClientRect();

        const ox =
            (
                rect.left -
                areaRect.left
            )
            /
            areaRect.width
            * 100;

        const oy =
            (
                rect.top -
                areaRect.top
            )
            /
            areaRect.height
            * 100;

        if (
            Math.abs(x - ox) < 12 &&
            Math.abs(y - oy) < 12
        ) {

            return true;
        }
    }

    return false;
}


// ==========================================
// MOVIMENTO DOS OBSTÁCULOS
// ==========================================
// DIFICULDADE AUMENTADA SOMENTE AQUI
// Obstáculos se movimentam um pouco mais
// rápido e mudam de direção com mais frequência.
// ==========================================

function iniciarMovimentoObstaculos() {

    pararMovimentoObstaculos();

    const obstaculos =
        document.querySelectorAll(".obstaculo");

    intervaloObstaculos =
        setInterval(

            function() {

                if (corridaTerminada) {
                    return;
                }

                obstaculos.forEach(

                    function(obstaculo) {

                        let x =
                            parseFloat(
                                obstaculo.style.left
                            );

                        let y =
                            parseFloat(
                                obstaculo.style.top
                            );

                        if (isNaN(x)) {

                            x =
                                Math.random() * 80 + 5;
                        }

                        if (isNaN(y)) {

                            y =
                                Math.random() * 75 + 5;
                        }


                        // MAIS DIFÍCIL:
                        // maior velocidade

                        const velocidade = 6;


                        // Movimento aleatório

                        const direcao =
                            Math.floor(
                                Math.random() * 4
                            );


                        if (direcao === 0) {
                            x += velocidade;
                        }

                        if (direcao === 1) {
                            x -= velocidade;
                        }

                        if (direcao === 2) {
                            y += velocidade;
                        }

                        if (direcao === 3) {
                            y -= velocidade;
                        }


                        // Mantém o obstáculo
                        // dentro da pista

                        x =
                            Math.max(
                                4,
                                Math.min(
                                    88,
                                    x
                                )
                            );

                        y =
                            Math.max(
                                5,
                                Math.min(
                                    92,
                                    y
                                )
                            );


                        obstaculo.style.left =
                            x + "%";

                        obstaculo.style.top =
                            y + "%";

                    }
                );


                verificarColisaoAutomatica();

            },

            // Antes: 800 ms
            // Agora: 600 ms
            // Os obstáculos mudam de posição
            // mais frequentemente.

            600
        );
}


// ==========================================
// PARAR OBSTÁCULOS
// ==========================================

function pararMovimentoObstaculos() {

    if (intervaloObstaculos) {

        clearInterval(
            intervaloObstaculos
        );

        intervaloObstaculos = null;
    }
}


// ==========================================
// COLISÃO COM OBSTÁCULO
// ==========================================

function bateuNoObstaculo() {

    const jogador =
        document.getElementById("jogador");

    const jogadorRect =
        jogador.getBoundingClientRect();

    const obstaculos =
        document.querySelectorAll(".obstaculo");

    for (
        const obstaculo of obstaculos
    ) {

        const rect =
            obstaculo.getBoundingClientRect();

        const margem = 5;

        if (

            jogadorRect.left <
            rect.right - margem &&

            jogadorRect.right >
            rect.left + margem &&

            jogadorRect.top <
            rect.bottom - margem &&

            jogadorRect.bottom >
            rect.top + margem

        ) {

            return true;
        }
    }

    return false;
}


// ==========================================
// COLISÃO AUTOMÁTICA
// ==========================================

function verificarColisaoAutomatica() {

    if (corridaTerminada) {
        return;
    }

    if (bateuNoObstaculo()) {

        perdeuVidaObstaculo();
    }
}


// ==========================================
// PERDER VIDA
// ==========================================

function perdeuVidaObstaculo() {

    if (!podePerderVida) {
        return;
    }

    vidas--;

    atualizarInterface();

    podePerderVida = false;

    document.getElementById("instrucaoCorrida")
        .textContent =
        "💥 Você bateu! -1 ❤️";

    if (vidas <= 0) {

        corridaTerminada = true;

        pararMovimentoObstaculos();

        setTimeout(
            finalizarJogo,
            800
        );

        return;
    }

    setTimeout(

        function() {

            podePerderVida = true;

            document.getElementById(
                "instrucaoCorrida"
            ).textContent =
                "🏃 Continue! Desvie dos obstáculos e pegue os lixos!";

        },

        1000
    );
}


// ==========================================
// MOVIMENTAR BONECO
// ==========================================

function moverJogador(direcao) {

    if (corridaTerminada) {
        return;
    }

    const velocidade = 4;

    let novoX = posX;

    let novoY = posY;


    if (direcao === "cima") {
        novoY -= velocidade;
    }

    if (direcao === "baixo") {
        novoY += velocidade;
    }

    if (direcao === "esquerda") {
        novoX -= velocidade;
    }

    if (direcao === "direita") {
        novoX += velocidade;
    }


    novoX =
        Math.max(
            3,
            Math.min(
                97,
                novoX
            )
        );


    novoY =
        Math.max(
            5,
            Math.min(
                95,
                novoY
            )
        );


    const jogador =
        document.getElementById("jogador");


    const antigaX = posX;

    const antigaY = posY;


    jogador.style.left =
        novoX + "%";

    jogador.style.top =
        novoY + "%";


    if (bateuNoObstaculo()) {

        jogador.style.left =
            antigaX + "%";

        jogador.style.top =
            antigaY + "%";

        perdeuVidaObstaculo();

        return;
    }


    posX = novoX;

    posY = novoY;

    verificarColeta();
}


// ==========================================
// TECLADO
// ==========================================

document.addEventListener(

    "keydown",

    function(event) {

        const corrida =
            document.getElementById("corrida");

        if (
            !corrida.classList.contains("ativa")
        ) {
            return;
        }

        const tecla =
            event.key.toLowerCase();


        if (
            event.key === "ArrowUp" ||
            tecla === "w"
        ) {
            moverJogador("cima");
        }

        if (
            event.key === "ArrowDown" ||
            tecla === "s"
        ) {
            moverJogador("baixo");
        }

        if (
            event.key === "ArrowLeft" ||
            tecla === "a"
        ) {
            moverJogador("esquerda");
        }

        if (
            event.key === "ArrowRight" ||
            tecla === "d"
        ) {
            moverJogador("direita");
        }

    }
);


// ==========================================
// PEGAR LIXO
// ==========================================

function verificarColeta() {

    const jogador =
        document.getElementById("jogador");

    const jogadorRect =
        jogador.getBoundingClientRect();

    const lixos =
        document.querySelectorAll(
            ".lixo:not(.pego)"
        );


    lixos.forEach(

        function(lixo) {

            const lixoRect =
                lixo.getBoundingClientRect();

            const distanciaX =
                Math.abs(
                    jogadorRect.left -
                    lixoRect.left
                );

            const distanciaY =
                Math.abs(
                    jogadorRect.top -
                    lixoRect.top
                );


            if (
                distanciaX < 35 &&
                distanciaY < 35
            ) {

                lixo.classList.add("pego");

                lixosColetados++;

                pontosCorrida += 5;

                atualizarInterface();

                document.getElementById(
                    "instrucaoCorrida"
                ).textContent =
                    "🗑️ Lixo coletado! +5 pontos!";

                verificarFimColeta();
            }

        }
    );
}


// ==========================================
// VERIFICAR TODOS OS LIXOS
// ==========================================

function verificarFimColeta() {

    const restantes =
        document.querySelectorAll(
            ".lixo:not(.pego)"
        );


    if (restantes.length === 0) {

        document.getElementById(
            "instrucaoCorrida"
        ).textContent =
            "🎉 Você pegou todos os lixos!";

        corridaTerminada = true;

        pararMovimentoObstaculos();

        setTimeout(
            iniciarSeparacao,
            1000
        );
    }
}


// ==========================================
// INICIAR SEPARAÇÃO
// ==========================================

function iniciarSeparacao() {

    indiceLixo = 0;

    tiposLixoRodada =
        [...tiposLixo];

    tiposLixoRodada.sort(

        function() {
            return Math.random() - 0.5;
        }
    );

    mostrarTela("lixeiras");

    mostrarLixoSeparacao();
}


// ==========================================
// MOSTRAR LIXO SEPARAÇÃO
// ==========================================

function mostrarLixoSeparacao() {

    if (
        indiceLixo >=
        tiposLixoRodada.length
    ) {

        finalizarJogo();

        return;
    }


    lixoSelecionado =
        tiposLixoRodada[indiceLixo];


    document.getElementById(
        "emojiLixoAtual"
    ).textContent =
        lixoSelecionado.emoji;


    document.getElementById(
        "nomeLixo"
    ).textContent =
        lixoSelecionado.nome;


    document.getElementById(
        "mensagemLixeira"
    ).textContent =
        "🤔 Descubra em qual lixeira colocar!";
}


// ==========================================
// ESCOLHER LIXEIRA
// ==========================================

function escolherLixeira(tipo) {

    if (!lixoSelecionado) {
        return;
    }


    const mensagem =
        document.getElementById(
            "mensagemLixeira"
        );


    if (
        tipo ===
        lixoSelecionado.tipo
    ) {

        pontosCorrida += 10;

        mensagem.textContent =
            "✅ CORRETO! +10 pontos! 🎉";

    } else {

        pontosCorrida -= 5;

        if (pontosCorrida < 0) {
            pontosCorrida = 0;
        }

        mensagem.textContent =
            "❌ ERRADO! -5 pontos.";
    }


    atualizarInterface();


    setTimeout(

        function() {

            indiceLixo++;

            mostrarLixoSeparacao();

        },

        1000
    );
}


// ==========================================
// FINALIZAR JOGO
// ==========================================

function finalizarJogo() {

    corridaTerminada = true;

    pararMovimentoObstaculos();


    const total =
        pontos +
        pontosCorrida;


    document.getElementById(
        "saudacaoFinal"
    ).textContent =
        "Parabéns, " +
        nomeJogador +
        "! 🎉";


    document.getElementById(
        "pontuacaoFinal"
    ).textContent =
        total +
        " pontos";


    const medalha =
        document.getElementById("medalha");


    const mensagem =
        document.getElementById("mensagemFinal");


    if (total >= 180) {

        medalha.textContent = "🥇";

        mensagem.textContent =
            "Excelente! Você cuidou do planeta e aprendeu muito! 🌎";

    }

    else if (total >= 120) {

        medalha.textContent = "🥈";

        mensagem.textContent =
            "Muito bem! Continue aprendendo! 👏";

    }

    else {

        medalha.textContent = "🥉";

        mensagem.textContent =
            "Parabéns por participar da missão! 🌱";
    }


    mostrarTela("resultado");
}


// ==========================================
// VOLTAR AO MENU
// ==========================================

function voltarMenu() {

    pararMovimentoObstaculos();

    corridaTerminada = true;

    mostrarTela("menu");
}


// ==========================================
// TROCAR TELA
// ==========================================

function mostrarTela(id) {

    const telas =
        document.querySelectorAll(".tela");


    telas.forEach(

        function(tela) {

            tela.classList.remove("ativa");

        }
    );


    document
        .getElementById(id)
        .classList.add("ativa");
}