const listaDeVoos = [
    { codigo: "G3-100", destino: "São Paulo", status: "Embarque", portao: "01" },
    { codigo: "LA-200", destino: "Rio de Janeiro", status: "Atrasado", portao: "04" },
    { codigo: "AD-300", destino: "Campinas", status: "Confirmado", portao: "02" },
    { codigo: "An-307", destino: "Toquio", status: "Confirmado", portao: "02" }
];


const tela = document.getElementById("telaDoAeroporto");

function atualizarPainel(voo) {
    let tela = document.getElementById("telaDoAeroporto").innerHTML = voo;
}
function atualizarPainel2() {
    let tela = document.getElementById("telaDoAeroporto").innerHTML = '';
}



listaDeVoos.forEach(voo => {

    const div = document.createElement("div");
    div.classList.add("card-voo");

    const tituloVoo = document.createElement("p");
    tituloVoo.innerHTML = voo.codigo;

    document.body.appendChild(div);
    div.appendChild(tituloVoo);

});

// 1. Capturando o Formulário e os Campos de Texto
const formulario = document.getElementById("formDespacho");
const campoCodigo = document.getElementById("inputCodigo");
const campoDestino = document.getElementById("inputDestino");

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

    let novoVoo = {
        codigo: codigoDigitado,
        destino: destinoDigitado,
        status: "Embarque",
        portao: "TBA" // To Be Announced (A definir)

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

