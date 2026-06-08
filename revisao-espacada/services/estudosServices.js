// Regras de negócio: cálculo de revisão espaçada e validações
const db = require("../database/estudoDatabase");

// Intervalos da técnica de revisão espaçada (em dias)
const INTERVALOS_REVISAO = [1, 7, 30];

/**
 * Calcula as datas de revisão a partir de uma data base.
 * @param {Date} dataBase - Data de início do estudo
 * @returns {string[]} - Array de datas no formato DD/MM/AAAA
 */
function calcularRevisoes(dataBase) {
  if (!(dataBase instanceof Date) || isNaN(dataBase.getTime())) {
    return null;
  }

  return INTERVALOS_REVISAO.map((dias) => {
    const data = new Date(dataBase.getTime());
    data.setDate(data.getDate() + dias);
    return formatarData(data);
  });
}

/**
 * Formata um objeto Date para string DD/MM/AAAA
 */
function formatarData(data) {
  const dia = String(data.getDate()).padStart(2, "0");
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const ano = data.getFullYear();
  return `${dia}/${mes}/${ano}`;
}

/**
 * Cadastra uma nova matéria estudada.
 * @param {string} nome - Nome da matéria
 * @param {string} descricao - Descrição do conteúdo estudado
 * @param {Date} dataEstudo - Data em que foi estudada (default: hoje)
 * @returns {{ sucesso: boolean, mensagem: string, dados?: object }}
 */
function cadastrarMateria(nome, descricao, dataEstudo = new Date()) {
  if (!nome || typeof nome !== "string" || nome.trim() === "") {
    return { sucesso: false, mensagem: "Nome da matéria é obrigatório." };
  }

  if (!descricao || typeof descricao !== "string" || descricao.trim() === "") {
    return { sucesso: false, mensagem: "Descrição é obrigatória." };
  }

  if (!(dataEstudo instanceof Date) || isNaN(dataEstudo.getTime())) {
    return { sucesso: false, mensagem: "Data de estudo inválida." };
  }

  const existe = db.findByNome(nome.trim());
  if (existe) {
    return { sucesso: false, mensagem: "Matéria já cadastrada. Use um nome diferente ou remova a existente." };
  }

  const revisoes = calcularRevisoes(dataEstudo);

  const materia = {
    nome: nome.trim(),
    descricao: descricao.trim(),
    dataEstudo: formatarData(dataEstudo),
    revisoes,
  };

  db.save(materia);

  return { sucesso: true, mensagem: "Matéria cadastrada com sucesso.", dados: materia };
}

/**
 * Busca uma matéria pelo nome.
 */
function buscarMateria(nome) {
  if (!nome || typeof nome !== "string" || nome.trim() === "") {
    return { sucesso: false, mensagem: "Nome é obrigatório para busca." };
  }
  const materia = db.findByNome(nome.trim());
  if (!materia) {
    return { sucesso: false, mensagem: "Matéria não encontrada." };
  }
  return { sucesso: true, dados: materia };
}

/**
 * Lista todas as matérias cadastradas.
 */
function listarMaterias() {
  const todas = db.getAll();
  return { sucesso: true, total: todas.length, dados: todas };
}

/**
 * Remove uma matéria pelo nome.
 */
function removerMateria(nome) {
  if (!nome || typeof nome !== "string" || nome.trim() === "") {
    return { sucesso: false, mensagem: "Nome é obrigatório para remoção." };
  }
  const removido = db.remove(nome.trim());
  if (!removido) {
    return { sucesso: false, mensagem: "Matéria não encontrada para remoção." };
  }
  return { sucesso: true, mensagem: "Matéria removida com sucesso." };
}

module.exports = {
  cadastrarMateria,
  buscarMateria,
  listarMaterias,
  removerMateria,
  calcularRevisoes,
  formatarData,
};
            