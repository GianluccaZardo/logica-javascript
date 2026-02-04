function contarVogais(texto) {
  if (typeof texto !== 'string') return 0;

  const vogais = 'aeiouAEIOUáéíóúãõâêô';
  let contador = 0;

  for (const caractere of texto) {
    if (vogais.includes(caractere)) {
      contador++;
    }
  }

  return contador;
}
