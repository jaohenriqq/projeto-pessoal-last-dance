

const db = require("../database/estudoDatabase");
const service = require("../services/estudosServices");
const controller = require("../controllers/estudoController");
 
// Limpa o banco antes de cada teste para garantir isolamento
beforeEach(() => {
  db.clear();
});
 
// ─────────────────────────────────────────────
// RF01 — Cadastro de matéria
// ─────────────────────────────────────────────
describe("RF01 - Cadastro de matéria", () => {
  test("Deve retornar sucesso ao cadastrar uma matéria válida", () => {
    const resultado = service.cadastrarMateria("Redação ENEM", "Tipos de dissertação", new Date("2024-03-10"));
    expect(resultado.sucesso).toBe(true);
  });
 
  test("Deve salvar a matéria no banco após cadastro", () => {
    service.cadastrarMateria("Matemática", "Funções quadráticas", new Date("2024-03-10"));
    const materia = db.findByNome("Matemática");
    expect(materia).not.toBeNull();
  });
 
  test("Deve armazenar nome e descrição corretamente", () => {
    service.cadastrarMateria("História", "Revolução Francesa", new Date("2024-03-10"));
    const materia = db.findByNome("História");
    expect(materia.nome).toBe("História");
    expect(materia.descricao).toBe("Revolução Francesa");
  });
});
 
// ─────────────────────────────────────────────
// RF02 — Campos obrigatórios
// ─────────────────────────────────────────────
describe("RF02 - Campos obrigatórios", () => {
  test("Deve retornar falha se o nome não for informado", () => {
    const resultado = service.cadastrarMateria("", "Descrição qualquer", new Date());
    expect(resultado.sucesso).toBe(false);
  });
 
  test("Deve retornar falha se a descrição não for informada", () => {
    const resultado = service.cadastrarMateria("Física", "", new Date());
    expect(resultado.sucesso).toBe(false);
  });
 
  test("Deve retornar falha se o nome for null", () => {
    const resultado = service.cadastrarMateria(null, "Descrição", new Date());
    expect(resultado.sucesso).toBe(false);
  });
 
  test("Deve retornar falha se a descrição for null", () => {
    const resultado = service.cadastrarMateria("Química", null, new Date());
    expect(resultado.sucesso).toBe(false);
  });
});
 
// ─────────────────────────────────────────────
// RF03 — Impedir duplicatas
// ─────────────────────────────────────────────
describe("RF03 - Impedir duplicatas", () => {
  test("Deve retornar falha ao tentar cadastrar matéria com nome repetido", () => {
    service.cadastrarMateria("Biologia", "Genética", new Date());
    const resultado = service.cadastrarMateria("Biologia", "Evolução", new Date());
    expect(resultado.sucesso).toBe(false);
  });
 
  test("Deve manter apenas um registro após tentativa duplicada", () => {
    service.cadastrarMateria("Inglês", "Phrasal verbs", new Date());
    service.cadastrarMateria("Inglês", "Past perfect", new Date());
    const todas = db.getAll();
    expect(todas.length).toBe(1);
  });
});
 
// ─────────────────────────────────────────────
// RF04 — Remover matéria
// ─────────────────────────────────────────────
describe("RF04 - Remover matéria", () => {
  test("Deve remover a matéria existente com sucesso", () => {
    service.cadastrarMateria("Filosofia", "Platão", new Date());
    const resultado = service.removerMateria("Filosofia");
    expect(resultado.sucesso).toBe(true);
  });
 
  test("Deve retornar falha ao tentar remover matéria inexistente", () => {
    const resultado = service.removerMateria("MatériaQueNãoExiste");
    expect(resultado.sucesso).toBe(false);
  });
 
  test("Deve remover apenas a matéria correta", () => {
    service.cadastrarMateria("Sociologia", "Durkheim", new Date());
    service.cadastrarMateria("Literatura", "Machado de Assis", new Date());
    service.removerMateria("Sociologia");
    expect(db.findByNome("Literatura")).not.toBeNull();
    expect(db.findByNome("Sociologia")).toBeNull();
  });
});
 
// ─────────────────────────────────────────────
// RF05 — Buscar matéria
// ─────────────────────────────────────────────
describe("RF05 - Buscar matéria", () => {
  test("Deve retornar a matéria ao buscar pelo nome", () => {
    service.cadastrarMateria("Química", "Tabela periódica", new Date());
    const resultado = service.buscarMateria("Química");
    expect(resultado.sucesso).toBe(true);
    expect(resultado.dados).not.toBeNull();
  });
 
  test("Deve retornar falha ao buscar matéria inexistente", () => {
    const resultado = service.buscarMateria("MatériaFantasma");
    expect(resultado.sucesso).toBe(false);
  });
});
 
// ─────────────────────────────────────────────
// RF06 — Listar todas as matérias
// ─────────────────────────────────────────────
describe("RF06 - Listar estoque de matérias", () => {
  test("Deve retornar lista vazia quando não há matérias", () => {
    const resultado = service.listarMaterias();
    expect(resultado.total).toBe(0);
  });
 
  test("Deve retornar todas as matérias cadastradas", () => {
    service.cadastrarMateria("Arte", "Renascimento", new Date());
    service.cadastrarMateria("Educação Física", "Fisiologia do exercício", new Date());
    const resultado = service.listarMaterias();
    expect(resultado.total).toBe(2);
  });
});
 
// ─────────────────────────────────────────────
// RF07 — Cálculo das datas de revisão espaçada
// ─────────────────────────────────────────────
describe("RF07 - Cálculo de revisão espaçada", () => {
  test("Deve retornar exatamente 3 datas de revisão", () => {
    const revisoes = service.calcularRevisoes(new Date("2024-03-10"));
    expect(revisoes.length).toBe(3);
  });
 
  test("Primeira revisão deve ser 1 dia após o estudo", () => {
    const revisoes = service.calcularRevisoes(new Date("2024-03-10"));
    expect(revisoes[0]).toBe("11/03/2024");
  });
 
  test("Segunda revisão deve ser 7 dias após o estudo", () => {
    const revisoes = service.calcularRevisoes(new Date("2024-03-10"));
    expect(revisoes[1]).toBe("17/03/2024");
  });
 
  test("Terceira revisão deve ser 30 dias após o estudo", () => {
    const revisoes = service.calcularRevisoes(new Date("2024-03-10"));
    expect(revisoes[2]).toBe("09/04/2024");
  });
 
  test("Deve calcular corretamente ao cruzar mês (fevereiro → março)", () => {
    // Caso crítico: evitar bug de final de mês
    const revisoes = service.calcularRevisoes(new Date("2024-02-28"));
    expect(revisoes[0]).toBe("29/02/2024"); // 2024 é bissexto
    expect(revisoes[1]).toBe("06/03/2024");
    expect(revisoes[2]).toBe("29/03/2024");
  });
 
  test("Deve cruzar corretamente de dezembro para janeiro", () => {
    const revisoes = service.calcularRevisoes(new Date("2024-12-31"));
    expect(revisoes[0]).toBe("01/01/2025");
    expect(revisoes[1]).toBe("07/01/2025");
    expect(revisoes[2]).toBe("30/01/2025");
  });
 
  test("Deve retornar null para data inválida", () => {
    const resultado = service.calcularRevisoes(new Date("data-invalida"));
    expect(resultado).toBeNull();
  });
});
 
// ─────────────────────────────────────────────
// Controller — Respostas formatadas
// ─────────────────────────────────────────────
describe("Controller - Respostas formatadas", () => {
  test("Cadastro válido deve retornar status sucesso e chaves de revisão", () => {
    const resp = controller.cadastrar("Programação", "Funções em JS", new Date("2024-06-01"));
    expect(resp.status).toBe("sucesso");
    expect(resp.proximasRevisoes).toHaveProperty("1 dia");
    expect(resp.proximasRevisoes).toHaveProperty("7 dias");
    expect(resp.proximasRevisoes).toHaveProperty("30 dias");
  });
 
  test("Cadastro inválido deve retornar status erro", () => {
    const resp = controller.cadastrar("", "sem nome", new Date());
    expect(resp.status).toBe("erro");
  });
 
  test("Listar deve retornar totalMaterias corretamente", () => {
    controller.cadastrar("Cálculo", "Derivadas", new Date());
    const resp = controller.listar();
    expect(resp.totalMaterias).toBe(1);
  });
 
  test("Remover matéria inexistente deve retornar status erro", () => {
    const resp = controller.remover("NãoExiste");
    expect(resp.status).toBe("erro");
  });
});
 