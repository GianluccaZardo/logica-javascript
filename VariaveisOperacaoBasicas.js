function calcularOperacoes(numero1, numero2) {
  if (numero2 === 0) {
    return {
      soma: numero1 + numero2,
      subtracao: numero1 - numero2,
      multiplicacao: numero1 * numero2,
      divisao: null
    };
  }

  return {
    soma: numero1 + numero2,
    subtracao: numero1 - numero2,
    multiplicacao: numero1 * numero2,
    divisao: numero1 / numero2
  };
}
