function normalizeValideIdade (idades){

    if(Array.isArray(idades) === true){

        const filtroIdade = idades.filter(
        (idade) => typeof idade === 'number' && !Number.isNaN(idade) && idade >= 0
        );
        const formataIdade = filtroIdade.map(idade => idade >= 18 ? ({idade: idade, categoria: "ADULTO"}) : ({idade: idade, categoria: "MENOR"}));

        return formataIdade
    }
    return null;
}