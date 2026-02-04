function validacaoTransferencias(valores, saldoInicial){
    if (!Array.isArray(valores)) return null;

        const ValidaSoldoInicial = (typeof saldoInicial === 'number' && !Number.isNaN(saldoInicial) && saldoInicial !== Array.isArray(saldoInicial)) ? saldoInicial : 0;

        const transacaoValida = valores.filter(
            (valor) => typeof valor.valor === 'number' && !Number.isNaN(valor.valor) && valor.valor >= 1 && (valor.tipo === 'ENTRADA' || valor.tipo === 'SAIDA')
        );

        const calculaTransacao = transacaoValida.reduce((acc,val) => {
            if(val.tipo === 'ENTRADA') 
                return {
                    ...acc,
                    totalEntradas: acc.totalEntradas + val.valor,
                    saldoFinal: acc.saldoFinal + val.valor,
                    transacaoEntrada: acc.transacaoEntrada + 1,
                    transacoes: acc.transacoes + 1,
                }
            if(val.tipo === 'SAIDA') {
                return {
                    ...acc,
                    totalSaidas: acc.totalSaidas + val.valor,
                    saldoFinal: acc.saldoFinal - val.valor, 
                    transacaoSaida: acc.transacaoSaida + 1,
                    transacoes: acc.transacoes + 1,
                }
            }
            return acc;
        }
        ,{totalEntradas: 0, totalSaidas: 0, saldoFinal: ValidaSoldoInicial, transacaoEntrada: 0, transacaoSaida: 0, transacoes: 0});

        return calculaTransacao;

}