// Banco de dados em memória — armazena todas as matérias cadastradas
let materias = [];

function getAll() {
  return materias;
}

function save(materia) {
  materias.push(materia);
}

function findByNome(nome) {
  return materias.find(
    (m) => m.nome.toLowerCase() === nome.toLowerCase()
  ) || null;
}

function remove(nome) {
  const antes = materias.length;
  materias = materias.filter(
    (m) => m.nome.toLowerCase() !== nome.toLowerCase()
  );
  return materias.length < antes;
}

function clear() {
  materias = [];
}

module.exports = { getAll, save, findByNome, remove, clear };
