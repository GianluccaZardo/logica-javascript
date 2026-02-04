function classificarIdade(idade) {
  if (typeof idade !== 'number' || Number.isNaN(idade) || idade < 0) {
    return null;
  }

  return idade >= 18 ? 'ADULTO' : 'MENOR';
}