// Controller: formata as respostas para quem usa o sistema
const service = require("../services/estudosServices");

function cadastrar(nome, descricao, dataEstudo) {
  const resultado = service.cadastrarMateria(nome, descricao, dataEstudo);

  if (!resultado.sucesso) {
    return { status: "erro", mensagem: resultado.mensagem };
  }

  const { dados } = resultado;
  return {
    status: "sucesso",
    mensagem: resultado.mensagem,
    materia: dados.nome,
    descricao: dados.descricao,
    estudadoEm: dados.dataEstudo,
    proximasRevisoes: {
      "1 dia":   dados.revisoes[0],
      "7 dias":  dados.revisoes[1],
      "30 dias": dados.revisoes[2],
    },
  };
}

function buscar(nome) {
  const resultado = service.buscarMateria(nome);

  if (!resultado.sucesso) {
    return { status: "erro", mensagem: resultado.mensagem };
  }

  const { dados } = resultado;
  return {
    status: "sucesso",
    materia: dados.nome,
    descricao: dados.descricao,
    estudadoEm: dados.dataEstudo,
    proximasRevisoes: {
      "1 dia":   dados.revisoes[0],
      "7 dias":  dados.revisoes[1],
      "30 dias": dados.revisoes[2],
    },
  };
}

function listar() {
  const resultado = service.listarMaterias();
  return {
    status: "sucesso",
    totalMaterias: resultado.total,
    materias: resultado.dados,
  };
}

function remover(nome) {
  const resultado = service.removerMateria(nome);
  return {
    status: resultado.sucesso ? "sucesso" : "erro",
    mensagem: resultado.mensagem,
  };
}

module.exports = { cadastrar, buscar, listar, remover };
