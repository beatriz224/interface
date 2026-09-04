


const tela = document.getElementById("telaDoAeroporto");

function atualizarPainel(voo) {
    let tela = document.getElementById("telaDoAeroporto").innerHTML = voo;
}
function atualizarPainel2() {
    let tela = document.getElementById("telaDoAeroporto").innerHTML = '';
}






// 2. Adicionando o "Ouvinte de Evento" no envio (submit) do formulário
formulario.addEventListener("submit", function (evento) {

    // DESAFIO 1: Impedir o recarregamento da página!
    // PESQUISE NO GOOGLE: "JavaScript prevent form submit reload MDN"
    // [COLOQUE O CÓDIGO AQUI]
    evento.preventDefault();
    // DESAFIO 2: Capturar o texto que o despachante digitou nos inputs
    // PESQUISE NO GOOGLE: "JavaScript get input value W3Schools"
    // let codigoDigitado = [COLOQUE O CÓDIGO AQUI];
    let codigoDigitado = document.getElementById("campoCodigo").value = "";
    // let destinoDigitado = [COLOQUE O CÓDIGO AQUI];
    let destinoDigitado = document.getElementById("campoDestino").value = "";
    // DESAFIO 3: Criar um novo objeto e atualizar a tela
    // a) Crie um novo objeto literal de Voo com os dados capturados
    let valores = {
        codigoDigitado= campoCodigo,
        destinoDigitado=campoCodigo,
    };


    // b) Adicione este novo voo dentro do Array 'listaDeVoos' (Lembra do push?)
    listaDeVoos.push(codigoDigitado, destinoDigitado);

    // c) Chame a função atualizarPainel() da aula passada para desenhar a tela novamente!

    // d) Opcional: Limpe os campos de texto para o próximo cadastro.
    // campoCodigo.value = ""; 
});

// ========================================================
// DESAFIO 1: O BOOT DO SISTEMA (Carregando a Caixa-Preta)
// ========================================================
// Em vez de começar com um Array vazio ou chumbado, vamos olhar o LocalStorage.
// PESQUISE NO GOOGLE: "JavaScript localStorage getItem MDN"
// PESQUISE NO GOOGLE: "JavaScript JSON parse W3Schools"


let lista = []; // Array que vai guardar os dados

// 1. Tente buscar os voos salvos no disco com o nome "diario_de_voos"
let voosSalvos = localStorage.getItem("diario_de_voos");

if (voosSalvos !== null) {
    lista = JSON.parse(voosSalvos);


} else {
    // Se for a primeira vez que o sistema roda, começa com um array vazio.
    lista = [];
}

// Executa a função que vocês já criaram para desenhar a tela
atualizarPainel();


// ========================================================
// DESAFIO 2: SALVANDO UM NOVO VOO (Gravando na Caixa-Preta)
// ========================================================
const formulario = document.getElementById("formDespacho");

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    let codigoDigitado = document.getElementById("inputCodigo").value;
    let destinoDigitado = document.getElementById("inputDestino").value;

    let novoVoo = { codigo: codigoDigitado, destino: destinoDigitado, status: "Embarque" };


    lista.push(novoVoo);


    let arrayConvertidoEmTexto = JSON.stringify(listaDeVoos);
    localStorage.setItem("diario_de_voos", voo);




    atualizarPainel();
    document.getElementById("inputCodigo").value = "";
    document.getElementById("inputDestino").value = "";
});


atualizarPainel();

// O Array global e o carregamento inicial do LocalStorage continuam iguais...

// ========================================================
// DESAFIO 1: A FUNÇÃO DE EXCLUIR (Delete)
// ========================================================
function cancelarVoo(codigoAlvo) {

    // 1. Precisamos remover do Array o voo que tem esse código.
    // DICA DE PESQUISA: "JavaScript Array filter MDN"
    // O filter() cria um novo array apenas com quem passa no teste.
    // Lógica: Filtre e guarde TODOS os voos, EXCETO aquele que tem o codigoAlvo!
  const array=[G3-100,LA-200,AD-300,An-307];

    
    listaDeVoos = [G3-100,LA-200,AD-300];

    // 2. Agora que o Array na RAM diminuiu, salve no disco e atualize a tela!
    salvarNoDiscoERenderizar( );
}

// ========================================================
// DESAFIO 2: A FUNÇÃO DE ATUALIZAR (Update)
// ========================================================
function alterarPortao(codigoAlvo, novoPortao) {
  

    let index = listaDeVoos.find((voo) => voo.codigo==codigoAlvo); 

    // 2. Se o voo existir (index maior ou igual a 0), altere o portão dele.
    if (index !== -1) {
        listaDeVoos[index].portao = novoPortao;

        // 3. Salve no disco e atualize a tela!
        salvarNoDiscoERenderizar();
    }
}

// ========================================================
// FUNÇÃO AUXILIAR: Para evitar repetição de código (DRY)
// ========================================================
function salvarNoDiscoERenderizar() {
    localStorage.setItem("diario_de_voos", JSON.stringify(listaDeVoos));
    atualizarPainel();
}

// ========================================================
// DESAFIO 3: ADICIONAR OS BOTÕES NA RENDERIZAÇÃO
// ========================================================
// Na sua função atualizarPainel(), onde você cria as divs (createElement):
function atualizarPainel() {
    let tela = document.getElementById("telaDoAeroporto");
    tela.innerHTML = "";

    listaDeVoos.forEach(voo => {
        let novoCard = document.createElement("div");
        novoCard.classList.add("card-voo");
        novoCard.innerHTML = `
            <h3>Voo ${voo.codigo} - Destino: ${voo.destino}</h3>
            <p>Portão: ${voo.portao}</p>
        `;

        // CRIANDO O BOTÃO DE CANCELAR DINAMICAMENTE
        let btnCancelar = document.createElement("button");
        btnCancelar.innerText = "Cancelar Voo ❌";
        btnCancelar.style.background = "red";

        // Adicionando o evento de clique que chama a nossa função passando o código!
        btnCancelar.addEventListener("click", function () {
            if (confirm(`Tem certeza que deseja cancelar o voo ${voo.codigo}?`)) {
                cancelarVoo(voo.codigo);
            }
        });

        // CRIANDO O BOTÃO DE ALTERAR PORTÃO (Tente fazer sozinho!)
        let btnPortao = document.createElement("button");
        btnPortao.innerText = "Mudar Portão 🔄";
        btnPortao.addEventListener("click", function () {
            let novo = prompt("Digite o novo número do portão:");
            if (novo) alterarPortao(voo.codigo, novo);
        });

        // Pendura os botões no card, e o card na tela
        novoCard.appendChild(btnPortao);
        novoCard.appendChild(btnCancelar);
        tela.appendChild(novoCard);
    });
}

// A URL do Satélite Meteorológico apontada para Assis Chateaubriand/PR
const urlSatelite = "https://api.open-meteo.com/v1/forecast?latitude=-24.41&longitude=-53.52&current_weather=true";

// ========================================================
// DESAFIO 1: A BUSCA ASSÍNCRONA (A Mágica do Tempo)
// ========================================================
// PESQUISE NO GOOGLE: "JavaScript async await MDN"
// PESQUISE NO GOOGLE: "JavaScript Fetch API W3Schools"

async function buscarClimaAtual() {
    try {
        console.log("Conectando ao satélite...");
        
        // 2. Use a função 'fetch' para buscar os dados na 'urlSatelite'.

        // ATENÇÃO: Você precisa mandar o JavaScript ESPERAR a resposta usando a palavra 'await'.
        let resposta = await fetch(urlSatelite);
        
        let dadosJson = await resposta.json();
        
       
        let temperaturaAtual = dadosJson.current_weather.temperature;
        
      
        document.getElementById("painelClima").innerText = `Temperatura Local: ${temperaturaAtual}°C 🌡️`;
        document.getElementById("painelClima").style.color = "cyan";

    } catch (erro) {
        // Se a internet cair, o sistema cai aqui!
        console.error("Falha na comunicação com o satélite:", erro);
        document.getElementById("painelClima").innerText = "Satélite Offline ❌";
        document.getElementById("painelClima").style.color = "red";
    }
}

// Executando a função ao carregar o sistema
buscarClimaAtual();

// SISTEMA DE PORTÕES (GATE CONTROL) - MODO HARDCORE
// Missão: Implementar regras de Associação de Objetos e Validação de Estado.

class Voo {
    constructor(codigo, companhia) {
        this.codigo = codigo;
        this.companhia = companhia;
    }
}

class Portao {
    constructor(numero) {
        this.numero = numero;
        this.vooAcoplado = null; // null significa que está vazio
        
        // DESAFIO 1: Crie uma variável de estado (booleana) para dizer se está ocupado.
        this.isOcupado = new Boolean(this.vooAcoplado);
    }

    acoplarVoo(aviao) {
        // DESAFIO 2: A Trava de Segurança
        // Faça um IF: Se o portão JÁ ESTIVER OCUPADO, o sistema deve "Cuspir" um Erro!
        // PESQUISE: "JavaScript throw new Error MDN"
        if (this.isOcupado>=1) {
            console.log("O portão está ocupado ");
        }

        // Se passar pelo IF sem dar erro, o avião acopla com sucesso!
        this.vooAcoplado = aviao;
        
        // DESAFIO 3: Altere o estado do portão para indicar que agora ele tem um dono!
        this.isOcupado = true;
        console.log(`✅ Sucesso: O voo ${aviao.codigo} acoplou no Portão ${this.numero}.`);
    }

    liberarPortao() {
        console.log(`Liberando o Portão ${this.numero} (O voo ${this.vooAcoplado.codigo} partiu)...`);
        
        // DESAFIO 4: Como você "limpa" os atributos para o portão voltar a ficar livre?
        this.vooAcoplado = null;
        this.isOcupado = null;
    }
}

// ========================================================
// A SIMULAÇÃO DO TERMINAL DE PASSAGEIROS
// ========================================================

// Criando 3 portões físicos no aeroporto
const terminalDePortoes = [
    new Portao("01"),
    new Portao("02"),
    new Portao("03")
];

// Criando 2 voos chegando da API
let vooLatam = new Voo("LA-111", "Latam");
let vooGol = new Voo("G3-222", "Gol");
let vooAzul = new Voo("AD-333", "Azul");

try {
    console.log("--- INICIANDO OPERAÇÃO NO PÁTIO ---");
    
    // Teste 1: Acoplando o Latam no Portão 1
    terminalDePortoes[0].acoplarVoo(vooLatam);
    
    // Teste 2: Tentando causar um acidente (Azul no mesmo portão!)
    // Se o seu Desafio 2 estiver certo, a linha abaixo VAI disparar um erro e cair no catch!
    terminalDePortoes[0].acoplarVoo(vooAzul); 
    
    // Se a linha acima falhar (der erro), a linha abaixo NÃO vai rodar (Segurança garantida).
    terminalDePortoes[1].acoplarVoo(vooGol); 

} catch (erro) {
    console.error("🚨 ALERTA NA TORRE DE CONTROLE:", erro.message);
}

// DESAFIO EXTRA (Descomente após resolver os anteriores):
// Como usar um array method (.find) para procurar automaticamente o primeiro portão livre?

let portaoLivre = terminalDePortoes.find(portao => [SUA REGRA DE BUSCA AQUI] );
if (portaoLivre) {
    portaoLivre.acoplarVoo(vooAzul);
} else {
    console.log("Não há portões disponíveis. O voo deve aguardar no ar.");
}

// SISTEMA DE DASHBOARDS - MODO HARDCORE
// Missão: Manipulação complexa de Arrays e Interatividade Sonora.

const frotaDoDia = [
    { codigo: "G3-11", status: "Confirmado", passageiros: 120 },
    { codigo: "LA-22", status: "Atrasado", passageiros: 200 },
    { codigo: "AZ-33", status: "Emergência", passageiros: 90 },
    { codigo: "AF-44", status: "Atrasado", passageiros: 300 }
];
  
console.log("=== PAINEL GERENCIAL DA DIRETORIA ===");

// ========================================================
// DESAFIO 1: O SOMATÓRIO (O temido Reduce)
// ========================================================
// A diretoria quer saber o total de passageiros na frota inteira!
// PESQUISE NO GOOGLE: "JavaScript Array reduce MDN"
// A função reduce "esmaga" o array em um único número (o acumulador).
// DICA: Não se esqueça de colocar o , 0 no final do reduce para o acumulador iniciar do zero!
  
var numPassageiros='inputpassageiros';
var valorInicial = 0;
var totalPassageiros = ['inputpassageiros'].reduce(
  (acumulador, valorAtual) => acumulador + valorAtual.x,
  valorInicial,
);


let totalPassageiros = frotaDoDia.reduce( 'totalPassageiros' );

console.log(`📊 TOTAL: Temos ${totalPassageiros} passageiros operando hoje.`);

// ========================================================
// DESAFIO 2: CONTAGEM DE ATRASOS (O Encadeamento)
// ========================================================
// Quantos voos estão atrasados hoje?
// DICA DE PESQUISA: Use o método .filter() para criar uma lista apenas com os atrasados, 
// e na mesma linha, use a propriedade .length para descobrir o tamanho dessa lista.
var horariodoportão=4;
  const passageiros=['totalPassageiros'];
  const atrasados=passageiros.filter((passageiros)> horariodoportão)
let qtdAtrasados = passageiros ;

console.log(`⚠️ ALERTA: Temos ${qtdAtrasados} voos atrasados no momento!`);

// ========================================================
// DESAFIO 3: O ALARME DE EMERGÊNCIA (Áudio API)
// ========================================================
// Se houver um voo em emergência, toque a sirene!
// PESQUISE NO GOOGLE: "JavaScript play audio from url HTMLAudioElement"


new Audio URL( "https://pixabay.com/pt/users/liecio-3298866/?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=189740">LIECIO</a> from <a href="https://pixabay.com/sound-effects//?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=189740");
myAudioElement.addEventListener("canplaythrough", (event) => {
  
  myAudioElement.play(Audio);
});
function verificarEmergencia(listaDeVoos) {
    // 1. O método find() procura se ALGUÉM está em emergência
    let temEmergencia = listaDeVoos.find(voo => voo.status === "Emergência");
    
    if (temEmergencia) {
        console.error(`🚨 EMERGÊNCIA DECLARADA NO VOO ${temEmergencia.codigo}! 🚨`);
        
        // 2. Crie uma nova instância de áudio passando o link do som:
        // let sirene = [NOVO OBJETO DE ÁUDIO AQUI];
        // Exemplo de link: "https://www.myinstants.com/media/sounds/nuclear-alarm.mp3"
        
        // 3. Dê o comando para o objeto tocar o som!
        // [COMANDO DE PLAY AQUI]
    }
}

// Para testar o áudio, é recomendado atrelar esta função a um clique de botão no HTML!
// O navegador bloqueia áudios que tocam sozinhos ao carregar a página por motivos de spam.
// Testem rodando a função verificarEmergencia(frotaDoDia); ao clicar num botão "Atualizar Painel".







