const listaDeVoos = [
    { codigo: "G3-100", destino: "São Paulo", status: "Embarque", portao: "01" },
    { codigo: "LA-200", destino: "Rio de Janeiro", status: "Atrasado", portao: "04" },
    { codigo: "AD-300", destino: "Campinas", status: "Confirmado", portao: "02" },
    { codigo: "An-307", destino: "Toquio", status: "Confirmado", portao: "02" }
];

listaDeVoos.forEach(voo => {

    const div = document.createElement("div");
    div.classList.add("card-voo");

    const tituloVoo = document.createElement("p");
    tituloVoo.innerHTML = voo.codigo;

    document.body.appendChild(div);
    div.appendChild(tituloVoo);

});


    let novoVoo = {
        codigo: codigoDigitado,
        destino: destinoDigitado,
        status: "Embarque",
        portao: "TBA" // To Be Announced (A definir)

    };