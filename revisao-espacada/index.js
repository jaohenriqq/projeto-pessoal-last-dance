// Ponto de entrada: demonstração do sistema
const controller = require("./controllers/estudoController");

console.log("📚 Sistema de Revisão Espaçada\n");

// Cadastrando matérias com data de hoje
const hoje = new Date();

const r1 = controller.cadastrar("Redação ENEM", "Estrutura da dissertação argumentativa", hoje);
console.log("📖 Cadastro 1:", JSON.stringify(r1, null, 2));

const r2 = controller.cadastrar("JavaScript", "Funções de alta ordem e closures", hoje);
console.log("\n📖 Cadastro 2:", JSON.stringify(r2, null, 2));

const r3 = controller.cadastrar("Matemática", "Progressões aritméticas e geométricas", hoje);
console.log("\n📖 Cadastro 3:", JSON.stringify(r3, null, 2));

console.log("\n📋 Todas as matérias:");
console.log(JSON.stringify(controller.listar(), null, 2));

console.log("\n🔍 Busca por 'JavaScript':");
console.log(JSON.stringify(controller.buscar("JavaScript"), null, 2));
