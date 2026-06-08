# projeto-pessoal-last-dance
# 📚 Sistema de Organização de Rotina de Estudos com Revisão Espaçada

Projeto pessoal desenvolvido com **lógica de programação pura** (sem bibliotecas externas), **testes automatizados com Jest** e **pipeline de CI/CD com GitHub Actions**.

---

## 🗂️ Sumário

- [Sobre o Projeto](#sobre-o-projeto)
- [Elicitação de Requisitos](#elicitação-de-requisitos)
- [Arquitetura do Projeto](#arquitetura-do-projeto)
- [Como Rodar o Projeto](#como-rodar-o-projeto)
- [Testes Automatizados](#testes-automatizados)
- [Pipeline CI/CD](#pipeline-cicd)
- [Explicação das Técnicas Utilizadas](#explicação-das-técnicas-utilizadas)

---

## Sobre o Projeto

Quando estudamos conteúdos densos — como Redação para o ENEM, programação ou matérias da escola — é comum esquecer o conteúdo poucos dias depois se não revisarmos. Organizar manualmente quando revisar cada matéria é caótico e pouco confiável.

**A solução:** um sistema simples de gerenciamento de estudos baseado na técnica de **revisão espaçada**. Você cadastra a matéria que estudou hoje e o sistema calcula automaticamente as datas exatas das próximas revisões:

| Revisão | Quando acontece |
|--------|----------------|
| 1ª     | 1 dia após o estudo |
| 2ª     | 7 dias após o estudo |
| 3ª     | 30 dias após o estudo |

Sem banco de dados externo, sem frameworks — apenas **lógica de programação**, **organização em camadas** e **testes que garantem que o cálculo de datas nunca quebra**.

---

## Elicitação de Requisitos

A elicitação de requisitos é o processo de identificar, entrevistar e documentar o que o sistema precisa fazer **antes de escrever qualquer código**.

### 👤 Stakeholder (Usuário do Sistema)

| Campo | Descrição |
|-------|-----------|
| Quem é | Estudante do ensino médio ou universitário |
| Objetivo | Organizar quais matérias estudou e quando deve revisá-las |
| Dor atual | Esquecer conteúdos por falta de revisão organizada |

---

### 📌 Requisitos Funcionais

São as funcionalidades que o sistema **deve ter** — o que ele faz.

| ID | Requisito | Descrição |
|----|-----------|-----------|
| RF01 | Cadastrar matéria | O sistema deve permitir cadastrar uma matéria com nome, descrição e data de estudo |
| RF02 | Campos obrigatórios | Nome e descrição são obrigatórios. Sem eles, o cadastro falha |
| RF03 | Impedir duplicatas | Não é possível cadastrar duas matérias com o mesmo nome |
| RF04 | Remover matéria | O sistema deve permitir remover uma matéria pelo nome |
| RF05 | Buscar matéria | O sistema deve retornar os dados de uma matéria ao buscar pelo nome |
| RF06 | Listar matérias | O sistema deve exibir todas as matérias cadastradas |
| RF07 | Calcular revisões | O sistema deve calcular as datas de revisão: +1 dia, +7 dias e +30 dias |

---

### 📌 Requisitos Não Funcionais

São as **qualidades** do sistema — como ele se comporta.

| ID | Requisito | Descrição |
|----|-----------|-----------|
| RNF01 | Sem bibliotecas externas | Toda lógica usa apenas JavaScript puro (sem express, mongoose, etc.) |
| RNF02 | Testável | Todo o sistema deve ser coberto por testes automatizados com Jest |
| RNF03 | Banco inicia vazio | Cada execução de teste começa com o banco zerado (isolamento) |
| RNF04 | CI/CD automatizado | O projeto deve rodar testes e build automaticamente via GitHub Actions |
| RNF05 | Código organizado | Separação clara entre database, service e controller |

---

### 📌 Regras de Negócio

| ID | Regra |
|----|-------|
| RN01 | Uma matéria só é cadastrada se nome e descrição forem válidos |
| RN02 | Dois cadastros com o mesmo nome são considerados duplicatas |
| RN03 | A remoção e busca são feitas pelo nome (case-insensitive) |
| RN04 | As revisões são sempre calculadas em relação à data de estudo fornecida |
| RN05 | O cálculo de datas deve funcionar corretamente ao cruzar meses e anos |

---

## Arquitetura do Projeto

```
revisao-espacada/
├── database/
│   └── estudoDatabase.js        ← Armazena os dados em memória (array)
├── services/
│   └── estudoService.js         ← Regras de negócio (calcular revisões, validar, buscar)
├── controllers/
│   └── estudoController.js      ← Interface com o mundo externo (respostas formatadas)
├── test/
│   └── estudoService.test.js    ← Testes automatizados com Jest
├── .github/
│   └── workflows/
│       └── ci.yml               ← Pipeline de CI/CD (GitHub Actions)
├── index.js                     ← Demonstração do sistema funcionando
├── package.json
└── README.md
```

### Por que essa divisão?

| Camada | Responsabilidade |
|--------|-----------------|
| `database` | Guardar e expor os dados (único lugar que sabe onde os dados ficam) |
| `service` | Aplicar as regras de negócio (validar, calcular datas, buscar, remover) |
| `controller` | Formatar as respostas para quem usa o sistema |
| `test` | Garantir que as regras funcionam corretamente em todos os cenários |

---

## Como Rodar o Projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) versão 18 ou superior
- [Git](https://git-scm.com/)

### Passo a passo

**1. Clone o repositório**
```bash
git clone https://github.com/seu-usuario/revisao-espacada.git
cd revisao-espacada
```

**2. Instale as dependências**
```bash
npm install
```

**3. Execute a demonstração**
```bash
node index.js
```

Saída esperada:
```
📚 Sistema de Revisão Espaçada

📖 Cadastro 1: {
  "status": "sucesso",
  "materia": "Redação ENEM",
  "estudadoEm": "07/06/2025",
  "proximasRevisoes": {
    "1 dia":   "08/06/2025",
    "7 dias":  "14/06/2025",
    "30 dias": "07/07/2025"
  }
}
```

**4. Rode os testes**
```bash
npm test
```

---

## Testes Automatizados

O projeto usa **Jest** para testes. Cada requisito funcional tem seus próprios casos de teste.

```bash
npm test
```

### Saída esperada

```
PASS test/estudoService.test.js
  RF01 - Cadastro de matéria
    ✓ Deve retornar sucesso ao cadastrar uma matéria válida
    ✓ Deve salvar a matéria no banco após cadastro
    ✓ Deve armazenar nome e descrição corretamente
  RF02 - Campos obrigatórios
    ✓ Deve retornar falha se o nome não for informado
    ✓ Deve retornar falha se a descrição não for informada
    ✓ Deve retornar falha se o nome for null
    ✓ Deve retornar falha se a descrição for null
  RF03 - Impedir duplicatas
    ✓ Deve retornar falha ao tentar cadastrar matéria com nome repetido
    ✓ Deve manter apenas um registro após tentativa duplicada
  RF04 - Remover matéria
    ✓ Deve remover a matéria existente com sucesso
    ✓ Deve retornar falha ao tentar remover matéria inexistente
    ✓ Deve remover apenas a matéria correta
  RF05 - Buscar matéria
    ✓ Deve retornar a matéria ao buscar pelo nome
    ✓ Deve retornar falha ao buscar matéria inexistente
  RF06 - Listar estoque de matérias
    ✓ Deve retornar lista vazia quando não há matérias
    ✓ Deve retornar todas as matérias cadastradas
  RF07 - Cálculo de revisão espaçada
    ✓ Deve retornar exatamente 3 datas de revisão
    ✓ Primeira revisão deve ser 1 dia após o estudo
    ✓ Segunda revisão deve ser 7 dias após o estudo
    ✓ Terceira revisão deve ser 30 dias após o estudo
    ✓ Deve calcular corretamente ao cruzar mês (fevereiro → março)
    ✓ Deve cruzar corretamente de dezembro para janeiro
    ✓ Deve retornar null para data inválida
  Controller - Respostas formatadas
    ✓ Cadastro válido deve retornar status sucesso e chaves de revisão
    ✓ Cadastro inválido deve retornar status erro
    ✓ Listar deve retornar totalMaterias corretamente
    ✓ Remover matéria inexistente deve retornar status erro

Tests: 27 passed, 27 total
```

### Técnicas de teste usadas

| Técnica | Onde aparece | O que faz |
|---------|-------------|-----------|
| `beforeEach` | Antes de cada teste | Limpa o banco para o teste começar zerado |
| `describe` | Agrupa testes por requisito | Organiza os testes em blocos temáticos |
| `test` / `it` | Cada caso individual | Define o que está sendo testado |
| `expect` | Dentro de cada teste | Verifica se o resultado é o esperado |
| `toBe` | Comparações simples | Compara valores primitivos (`true`, `false`) |
| `toBeNull` | Busca sem resultado | Verifica se o retorno foi `null` |
| `not.toBeNull` | Busca com resultado | Verifica que o retorno não é `null` |
| `toHaveProperty` | Objetos formatados | Verifica se a chave existe no objeto |

---

## Pipeline CI/CD

O arquivo `.github/workflows/ci.yml` define dois jobs que rodam automaticamente no GitHub.

### Quando o pipeline roda?

| Evento | Branches afetadas |
|--------|--------------------|
| `push` (envio de código) | `main` e `develop` |
| `pull_request` (revisão) | `main` |

### Estrutura do pipeline

```
Pipeline CI/CD
│
├── JOB 1: test  ─────────────────────────────────────────────
│   ├── Step 1: 📥 Checkout do código
│   ├── Step 2: ⚙️  Configurar Node.js 20
│   ├── Step 3: 📦 npm install
│   └── Step 4: ✅ npm test (Jest — 27 testes)
│
└── JOB 2: build  (só roda se JOB 1 passar) ─────────────────
    ├── Step 1: 📥 Checkout do código
    ├── Step 2: ⚙️  Configurar Node.js 20
    ├── Step 3: 📦 npm install
    ├── Step 4: 🔍 Verificar estrutura de arquivos
    └── Step 5: 🚀 Simular empacotamento (build)
```

### Conceitos de CI/CD usados

| Conceito | Onde está no projeto |
|----------|---------------------|
| Pipeline | O arquivo `.github/workflows/ci.yml` inteiro |
| Job | `test` e `build` — blocos independentes de trabalho |
| Step | Cada `- name:` dentro de um job |
| Branch | `main` e `develop` definidos no `on: push` |
| Variables | `env: NODE_VERSION` e `PROJECT_NAME` |
| `needs` | `needs: test` — o build só roda se os testes passarem |
| Cache | `cache: "npm"` — acelera builds reutilizando node_modules |
| Triggers | `on: push` e `on: pull_request` |

---

## Explicação das Técnicas Utilizadas

### O que é CI/CD?

**CI (Integração Contínua)** significa que, sempre que alguém envia código novo, o sistema roda os testes automaticamente para garantir que nada quebrou.

**CD (Entrega Contínua)** significa que, após os testes passarem, o código pode ser empacotado e enviado para produção automaticamente.

### Por que usar?

Sem CI/CD: você envia código, esquece de testar, e só descobre o erro dias depois.
Com CI/CD: o GitHub testa automaticamente e te avisa imediatamente se algo quebrou.

### Por que os testes de data são críticos neste projeto?

O coração do sistema é o **cálculo de revisão espaçada**. Se a função que calcula datas tiver um bug, o usuário vai revisar no dia errado — o que derrota completamente o propósito do sistema.

Por isso, o CI/CD testa especificamente os **casos extremos de datas**:

| Cenário testado | Por que importa |
|-----------------|-----------------|
| Cruzar de fevereiro para março | Fevereiro tem 28 ou 29 dias — meses diferentes |
| Cruzar de dezembro para janeiro | Vira o ano |
| Ano bissexto (29/02) | Só existe a cada 4 anos |
| Data inválida | Deve retornar null sem quebrar o sistema |

Se qualquer um desses testes falhar, o **pipeline barra o deploy automaticamente** — o código quebrado nunca chega ao usuário.

### Fluxo antes da automação (fluxo manual)

```
Dev escreve código
↓
Testa manualmente no computador
↓
Envia para o repositório
↓
Acessa servidor via SSH
↓
git pull
↓
reinicia servidor
↓
abre o sistema e testa novamente
```

❌ **Problema:** qualquer erro só aparece depois de tudo isso. Muito tempo perdido.

### Fluxo moderno com CI/CD

```
Dev escreve código e cria testes
↓
git push
↓
GitHub Actions inicia automaticamente
↓
Máquina Ubuntu criada na nuvem
↓
npm install → npm test (27 testes)
↓
Se todos passam → npm run build
↓
Pipeline verde ✅ — código aprovado
```

✅ **Resultado:** erros são detectados em segundos, antes de chegar a qualquer usuário.

---

## Comandos Git úteis

```bash
# Enviar para o GitHub:
git status
git add .
git commit -m "feat: adiciona cálculo de revisão espaçada"
git push origin develop

# Criar uma branch nova para feature:
git branch feature/nova-funcionalidade
git switch feature/nova-funcionalidade

# Criar branch de CI e enviar:
git branch ci/add-build-job
git switch ci/add-build-job
git add .
git commit -m "ci: adiciona job de build com verificação de arquivos"
git push origin ci/add-build-job

# Deletar branch local após merge:
git branch -D feature/nova-funcionalidade
```

