const listaDeVoos = [
    { codigo: "G3-100", destino: "São Paulo", status: "Embarque", portao: "01" },
    { codigo: "LA-200", destino: "Rio de Janeiro", status: "Atrasado", portao: "04" },
    { codigo: "AD-300", destino: "Campinas", status: "Confirmado", portao: "02" }
];

// Capturamos a div vazia do HTML onde os voos devem aparecer
const tela = document.getElementById("telaDoAeroporto");

// DESAFIO 1: A Função de Renderização Dinâmica
function atualizarPainel(voo) {
    let tela = document.getElementById("telaDoAeroporto").innerHTML= voo;
}
function atualizarPainel2(){
    let tela = document.getElementById("telaDoAeroporto").innerHTML='';
}
    
    // Passo 2: Percorrer o Array (Pesquise: "JavaScript forEach MDN")

    listaDeVoos.forEach(voo => {
        // [AQUI FALTA CÓDIGO!]
        const div = document.createElement("div");
        div.classList.add("card-voo");

        const tituloVoo = document.createElement("p");
        tituloVoo.innerHTML=voo.codigo;

        document.body.appendChild(div);
        div.appendChild(tituloVoo);
             // 2. Coloque a classe CSS "card-voo" nessa div (Pesquise: "classList.add W3Schools")
        // 3. Coloque o texto do voo dentro da div (Pesquise: "innerHTML")
        // 4. Prenda essa nova div dentro da "tela" (Pesquise: "appendChild MDN")
    });


// Executando a função para desenhar a tela inicial
atualizarPainel();

