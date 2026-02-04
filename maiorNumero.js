function verificarMaiorNumero(numeros) {
  if (!Array.isArray(numeros)) {
    return null;
  }

  const numerosValidos = numeros.filter(
    (valor) => typeof valor === 'number' && !Number.isNaN(valor)
  );

  if (numerosValidos.length === 0) {
    return null;
  }

  return numerosValidos.reduce(
    (maior, atual) => (atual > maior ? atual : maior)
  );
}