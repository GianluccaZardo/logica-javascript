function somaNumeros(numeros) {
  if (!Array.isArray(numeros)) {
    return null;
  }

  return numeros.reduce((acc, curr) => {
    if (typeof curr === 'number' && !Number.isNaN(curr)) {
      return acc + curr;
    }

    return acc;
  }, 0);
}
