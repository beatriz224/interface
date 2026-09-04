// ARQUIVO: Torre.js
class TorreDeControle {
    // 1. Crie uma variável estática para guardar a única instância possível!
    static instanciaUnica;

    constructor() {
        // 2. A Trava do Singleton:
        // Se a 'instanciaUnica' JÁ EXISTE, aborte a criação e RETORNE a que já existe!
        if (instanciaUnica) {
            return  [instanciaUnica];
        }

        // Se chegou aqui, é porque é a primeira vez. Construa a torre!
        this.nome = "Torre Central";
        this.pistaOcupada = false;
           return 'pista desocupada';
        // 3. Salve o próprio objeto recém-criado (this) na variável estática!
    
    }
    static pistaOcupada;
    // ... métodos ...
}
export default TorreDeControle;