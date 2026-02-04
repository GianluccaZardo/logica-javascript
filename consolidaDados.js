function consolidarUsuarios(usuarios) {
  if (!Array.isArray(usuarios)) return [];

  const map = {};

  for (const usuario of usuarios) {
    if ( !usuario || typeof usuario.id !== 'number' || !Number.isFinite(usuario.id) || typeof usuario.nome !== 'string' || typeof usuario.ativo !== 'boolean') {
      continue;
    }

    const id = usuario.id;
    const nome = usuario.nome.trim();
    const ativo = usuario.ativo === true;

    if (!map[id]) {
      map[id] = {
        id,
        nome,
        ativo
      };
      continue;
    }

    map[id].ativo = map[id].ativo || ativo;

    if (!map[id].nome && nome) {
      map[id].nome = nome;
    }
  }

  return Object.values(map);
}
