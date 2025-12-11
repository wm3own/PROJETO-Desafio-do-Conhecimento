const questions = {
    facil: [
        { q: "O que significa HTML?", a: ["HyperText Markup Language", "HomeTool Markup Language", "HyperText Machine Language"], correct: 0 },
        { q: "O que é CSS?", a: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets"], correct: 1 },
        { q: "Qual é a tag HTML usada para criar um parágrafo?", a: ["<p>", "<div>", "<header>"], correct: 0 },
        { q: "Qual dessas é uma unidade de medida válida no CSS?", a: ["mm", "px", "ms"], correct: 1 },
        { q: "Como se chama a técnica de design responsivo que adapta o layout da página de acordo com o tamanho da tela?", a: ["Media Queries", "Flexbox", "Grid Layout"], correct: 0 },
        { q: "Qual é o valor padrão da propriedade `position` no CSS?", a: ["relative", "static", "fixed"], correct: 1 },
        { q: "Qual tag HTML é usada para incluir imagens?", a: ["<img>", "<image>", "<picture>"], correct: 0 },
        { q: "Qual dos seguintes é um tipo de seletor CSS?", a: ["Class", "Pseudo-classe", "Todos os anteriores"], correct: 2 },
        { q: "Qual a propriedade CSS usada para alterar a cor do texto?", a: ["text-color", "color", "font-color"], correct: 1 },
        { q: "Qual tag HTML é usada para inserir links?", a: ["<src>", "<a>", "<href>"], correct: 1 },
        { q: "Em CSS, o que faz a propriedade `display: block`?", a: ["Faz o elemento ocupar toda a largura disponível", "Deixa o elemento invisível", "Faz o elemento se comportar como um link"], correct: 0 },
        { q: "Qual tag HTML é usada para criar uma lista não ordenada?", a: ["<ul>", "<ol>", "<li>"], correct: 0 },
        { q: "Qual é o formato correto para um link em HTML?", a: ["<link href='url'>", "<a href='url'>", "<a>url</a>"], correct: 1 },
        { q: "Qual a diferença entre `class` e `id` em HTML?", a: ["`id` pode ser repetido em vários elementos", "`id` é único, enquanto `class` pode ser usada em vários elementos", "Não há diferença entre os dois"], correct: 1 },
        { q: "Qual tag é usada para adicionar uma linha horizontal em uma página web?", a: ["<hr>", "<line>", "<break>"], correct: 0 }
    ],
    medio: [
        { q: "O que é o `flexbox` no CSS?", a: ["Uma propriedade para animações", "Uma técnica para criar layouts de várias colunas", "Um modelo de layout para distribuir itens ao longo de um eixo"], correct: 2 },
        { q: "Qual é a tag correta para incluir um arquivo JavaScript em HTML?", a: ["<link src='script.js'>", "<js src='script.js'>", "<script src='script.js'></script>"], correct: 2 },
        { q: "O que significa a sigla DOM no contexto de JavaScript?", a: ["Document Object Model", "Data Object Model", "Dynamic Online Model"], correct: 0 },
        { q: "Qual método em JavaScript é usado para selecionar um elemento pelo ID?", a: ["document.querySelector()", "document.getElementById()", "document.getElementByClass()"], correct: 1 },
        { q: "O que é o `box-sizing` no CSS?", a: ["A propriedade define se o conteúdo está dentro ou fora do container", "Define o comportamento do box model", "Controla a largura e altura total de um elemento"], correct: 2 },
        { q: "Qual a diferença entre `class` e `id` em HTML?", a: ["`id` pode ser repetido em vários elementos", "`id` é único, enquanto `class` pode ser usada em vários elementos", "Não há diferença entre os dois"], correct: 1 },
        { q: "Qual é a diferença entre `display: inline` e `display: block` no CSS?", a: ["`inline` ocupa toda a largura disponível, enquanto `block` não", "`block` coloca o elemento no fluxo normal e `inline` empilha", "`inline` não quebra a linha, enquanto `block` quebra a linha"], correct: 2 },
        { q: "O que é o modelo de box model no CSS?", a: ["É o modelo de formatação da página", "O método para aplicar estilos a caixas de texto", "Descreve como os elementos são renderizados e com que espaço são ocupados"], correct: 2 },
        { q: "Qual a principal vantagem do uso de CSS Grid?", a: ["Ele facilita o uso de listas", "Ele permite criar layouts complexos sem complicação", "Ele organiza o conteúdo em linhas e colunas de maneira flexível"], correct: 2 },
        { q: "Qual o valor padrão da propriedade `position` no CSS?", a: ["fixed", "static", "absolute"], correct: 1 },
        { q: "Como se chama a técnica de alterar o conteúdo de uma página sem recarregar a página inteira em JavaScript?", a: ["AJAX", "AJAX", "JSON"], correct: 0 },
        { q: "Como se chama a técnica de criar uma animação de movimento no CSS?", a: ["`@move`", "`@keyframes`", "`@keyframes`"], correct: 1 },
        { q: "Qual é a maneira correta de escrever um seletor de classe em CSS?", a: ["#myClass", ".myClass", ".myClass"], correct: 1 },
        { q: "Como fazer uma transição suave ao alterar a cor de fundo em CSS?", a: ["transition: color 0.5s ease;", "transition: background-color 0.5s ease;", "transition: background-color 0.5s ease;"], correct: 1 },
        { q: "Qual a diferença entre `const`, `let` e `var` no JavaScript?", a: ["`var` e `let` são variáveis globais, `const` é local", "`const` não pode ser reatribuído, enquanto `let` e `var` podem", "Não há diferença, todos são iguais"], correct: 1 }
    ],
    dificil: [
        { q: "Qual a diferença entre `null` e `undefined` no JavaScript?", a: ["`null` é um valor de objeto, `undefined` é um valor não atribuído", "Ambos são a mesma coisa", "`null` é um valor explícito, `undefined` é um valor não atribuído"], correct: 2 },
        { q: "O que é o `Event Delegation` em JavaScript?", a: ["Técnica de manipulação de eventos em que eventos são atribuídos a um elemento pai", "Técnica que melhora o desempenho ao usar um único listener para múltiplos elementos", "Técnica para capturar eventos em elementos internos"], correct: 1 },
        { q: "O que significa o termo 'hoisting' em JavaScript?", a: ["Movendo funções para o final do código", "O JavaScript sobe as declarações de variáveis e funções antes da execução", "Um método de otimização de código"], correct: 1 },
        { q: "Qual é a diferença entre `==` e `===` em JavaScript?", a: ["Ambos são usados para comparar valores e tipos de dados", "`==` compara apenas o valor, enquanto `===` compara o valor e o tipo", "`==` compara valores e `===` compara valores e tipos"], correct: 1 },
        { q: "O que é `Promise` no JavaScript?", a: ["Uma função assíncrona que retorna valores de eventos", "Uma técnica de organização de código", "Um objeto que representa o valor de uma operação assíncrona que pode ser resolvida ou rejeitada"], correct: 2 },
        { q: "O que é um `callback` em JavaScript?", a: ["Uma função que é executada em segundo plano", "Uma função passada como argumento para outra função que será executada depois", "Uma função chamada diretamente pelo navegador"], correct: 1 },
        { q: "O que é o `this` em JavaScript?", a: ["Uma referência ao elemento atual", "Uma palavra reservada para objetos", "Refere-se ao contexto de execução do código (geralmente o objeto que chamou a função)"], correct: 2 },
        { q: "Qual é a diferença entre `setTimeout` e `setInterval` em JavaScript?", a: ["`setTimeout` executa uma ação após um tempo específico, enquanto `setInterval` executa uma ação repetidamente", "`setInterval` executa uma ação uma vez, enquanto `setTimeout` executa repetidamente", "Ambos executam uma ação após um tempo específico"], correct: 0 },
        // Add more difficult questions if necessary
    ]
};

let currentLevel, score = 0, timer, timeLeft = 300;
let questionIndex = 0;
let playerName = "";

const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const endScreen = document.getElementById("end-screen");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");
const answersDiv = document.getElementById("answers");
const questionText = document.getElementById("question");

document.getElementById("startBtn").onclick = startGame;
document.getElementById("restartBtn").onclick = () => location.reload();

function startGame() {
    playerName = document.getElementById("playerName").value;

    if (playerName === "") {
        alert("Digite seu nome!");
        return;
    }

    currentLevel = document.getElementById("level").value;

    startScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");

    loadQuestion();
    startTimer();
}

function startTimer() {
    timeLeft = 300;
    timerDisplay.textContent = `TEMPO: ${timeLeft}s`;

    timer = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = `TEMPO: ${timeLeft}s`;

        document.getElementById("beep").play();

        if (timeLeft <= 0) {
            clearInterval(timer);
            wrongAnswer(true);
        }
    }, 1000);
}

function loadQuestion() {
    const q = questions[currentLevel][questionIndex];

    questionText.textContent = q.q;
    answersDiv.innerHTML = "";

    q.a.forEach((answer, i) => {
        const btn = document.createElement("button");
        btn.textContent = answer;
        btn.onclick = () => checkAnswer(i);
        answersDiv.appendChild(btn);
    });
}

function checkAnswer(index) {
    clearInterval(timer);

    const q = questions[currentLevel][questionIndex];

    if (index === q.correct) {
        document.getElementById("correctSound").play();
        score++;
        scoreDisplay.textContent = "PONTOS: " + score;
    } else {
        document.getElementById("wrongSound").play();
    }

    nextQuestion();
}

function wrongAnswer() {
    document.getElementById("wrongSound").play();
    nextQuestion();
}

function nextQuestion() {
    questionIndex++;

    if (questionIndex >= questions[currentLevel].length) {
        endGame();
        return;
    }

    loadQuestion();
    startTimer();
}

function endGame() {
    gameScreen.classList.add("hidden");
    endScreen.classList.remove("hidden");

    document.getElementById("finalMsg").textContent =
        `${playerName}, sua pontuação final foi: ${score}`;
}
