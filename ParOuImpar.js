function verificarParidade(valor) {
  if (typeof valor !== 'number' || Number.isNaN(valor)) {
    return null;
  }

  return valor % 2 === 0 ? 'PAR' : 'IMPAR';
}
