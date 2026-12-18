# 🤖 AI-Driven TestOps Framework: Autonomous QA Agents, Playwright & Robot Orchestration

[![Playwright](https://img.shields.io/badge/Playwright-v1.49-45ba4b?logo=playwright&logoColor=white)](https://playwright.dev/)
[![Robot Framework](https://img.shields.io/badge/Robot%20Framework-Orchestrator-000000?logo=robotframework&logoColor=white)](https://robotframework.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict%20Mode-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Python](https://img.shields.io/badge/Python-3.13-blue?logo=python&logoColor=white)](https://www.python.org/)
[![Google Gemini](https://img.shields.io/badge/Google%20Gemini-AI%20Agents-8e75ff?logo=google&logoColor=white)](https://ai.google.dev/)
[![Jira & Xray](https://img.shields.io/badge/Jira%20Cloud-Xray%20Test%20Management-0052cc?logo=jira&logoColor=white)](https://www.atlassian.com/software/jira)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> **Framework de Engenharia de Qualidade e TestOps de Alto Desempenho:** Orquestração híbrida de testes E2E (Web Desktop & Mobile), subagentes autônomos de IA para geração de BDD e auditoria com autorreparo (*Self-Healing*), e sincronização determinística com o ecossistema Atlassian Jira Cloud & Xray.

---

## 🏛️ 1. Arquitetura do Sistema

O framework foi projetado seguindo o ciclo **Research -> Strategy -> Execution**, dividindo responsabilidades entre agentes especialistas, orquestração de esteira e automação de navegadores:

```mermaid
graph TD
    A[Jira Cloud User Story] -->|API REST| B[qa-gherkin-specialist Agent]
    B -->|Gera BDD Padronizado| C[Feature Files Gherkin]
    C -->|POM TypeScript| D[Playwright Multi-Device Tests]
    D -->|Execução Desktop & Mobile| E{Teste Passou?}
    E -->|Sim| F[Publica Resultados no Xray]
    E -->|Não| G[Captura Logs + Screenshots + Vídeos]
    G -->|Autópsia Multimodal| H[qa-bug-auditor Agent]
    H -->|Classificação Técnica| I{Origem da Falha}
    I -->|A: Seletor Frágil / Flakiness| J[Self-Healing: Correção Cirúrgica & Reteste]
    I -->|B: Defeito Real do Sistema| K[Abertura Automática de Bug no Jira]
    J -->|Reteste Passou| F
    J -->|Reteste Falhou| K
    K -->|Vínculo Relates| A
```

---

## 🌟 2. Diferenciais e Destaques Técnicos

### 🤖 Subagentes Especialistas Nativos (Gemini CLI)
* **`qa-gherkin-specialist`:** Analisa requisitos complexos de logística B2B (FOB, CIF de Cargas, Cotas Compartilhadas e Transferências) e gera cenários Gherkin com tags `@web`, `@mobile` e `@cross-platform`.
* **`qa-playwright-automator`:** Implementa testes tipados em TypeScript sem `any`, utilizando o padrão **Page Object Model (POM)** e seletores resilientes e acessíveis (`getByRole`, `getByLabel`, `getByTestId`).
* **`qa-bug-auditor`:** Realiza autópsia multimodal de falhas web/mobile, classifica o erro em **17 categorias técnicas padronizadas** e comanda o ciclo de autorreparo (*Self-Healing*).
* **`qa-pipeline-architect`:** Governança da esteira em Robot Framework e orquestração de artefatos.

### 📱 Paridade Cross-Platform (Web & Mobile)
O framework valida regras de espelhamento em tempo real: uma transação ou agendamento logístico criado na plataforma Web Desktop (1920x1080) é verificado simultaneamente na emulação Mobile (Android Pixel 7 / iOS iPhone SE), garantindo integridade de estado e consistência de dados.

### 🔄 Ciclo de Autorreparo (Self-Healing Loop)
Quando um teste falha na esteira, o agente auditor:
1. Inspeciona o stacktrace e o screenshot de falha.
2. Identifica se a falha é originada por seletor obsoleto, label alterado ou timeout.
3. Aplica a correção cirúrgica no Page Object correspondente.
4. Executa o **reteste comprobatório** (`npx playwright test --project="..."`).
5. Se o reteste passar, valida a correção automaticamente; se persistir, abre a Issue de `Bug` no Jira com laudo técnico completo.

### 🔗 Integração Determinística com Jira Cloud & Xray
Através de um cliente CLI proprietário (`jira_client.py`), o framework executa:
* Busca de histórias e critérios de aceite via REST API v2.
* Registro dos cenários BDD como comentário estruturado na História.
* Criação automatizada das issues do Xray: `[Test]`, `[Test Set]` e `[Test Execution]`, respeitando a regra mandatória de identificação `US #<KEY> - <Título>`.
* Abertura de bugs no board do projeto vinculados à história de origem.

---

## 📂 3. Estrutura do Repositório

```bash
ai-testops-agentic-framework/
├── .gemini/
│   ├── agents/                     # Subagentes especialistas nativos de IA
│   │   ├── qa-bug-auditor.md
│   │   ├── qa-gherkin-specialist.md
│   │   ├── qa-pipeline-architect.md
│   │   └── qa-playwright-automator.md
│   ├── skills/                     # Skills modulares reutilizáveis
│   │   ├── jira-sync/              # Cliente REST API Jira Cloud & Xray
│   │   ├── playwright-automation/  # Guias de POM e seletores resilientes
│   │   ├── robot-pipeline-orchestrator/ # Padrões de engenharia Robot
│   │   └── sofist-qa-standards/    # Regras de negócios e 17 classificações
│   └── settings.json               # Configuração dos servidores MCP
├── Automacoes/
│   ├── Automacao/                  # Scripts de sincronização e ambiente
│   │   ├── report_bug.py           # Reporte de bugs com Gemini multimodal
│   │   ├── sync_gherkin.py         # Sincronizador de BDD com Jira/Xray
│   │   └── .env.example            # Template de variáveis de ambiente
│   ├── Pipeline/                   # Orquestração contínua em Robot Framework
│   │   ├── libraries/GeminiLibrary.py # Biblioteca mestre customizada
│   │   ├── suites/esteira_qa_ia.robot# Suíte E2E orquestrada
│   │   └── tests/test_jira_sync.py # Testes unitários da integração
│   └── Playwright/                 # Projeto de automação E2E TypeScript
│       ├── features/               # Especificações BDD (Gherkin)
│       ├── pages/                  # Page Object Model (Desktop & Mobile)
│       ├── tests/                  # Specs de teste end-to-end
│       └── playwright.config.ts    # Configuração de múltiplos dispositivos
├── GEMINI.md                       # Governança mandante do agente CLI
└── package.json
```

---

## 🚀 4. Guia Rápido de Execução

### Pré-requisitos
* Node.js 20+
* Python 3.11+
* Git

### 1. Clonar o Repositório
```bash
git clone https://github.com/Julli-Cumming/ai-testops-agentic-framework.git
cd ai-testops-agentic-framework
```

### 2. Instalar Dependências
```bash
# Dependências do Playwright (TypeScript)
cd Automacoes/Playwright
npm install
npx playwright install --with-deps

# Dependências Python (Robot Framework & Google GenAI)
cd ../..
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
```

### 3. Configurar Variáveis de Ambiente
Copie o arquivo de exemplo e preencha suas chaves:
```bash
cp Automacoes/Automacao/.env.example Automacoes/Automacao/.env
```

### 4. Executar os Testes Playwright
```bash
cd Automacoes/Playwright

# Execução no Desktop Chrome (1920x1080)
npx playwright test --project="Desktop Chrome"

# Execução na Emulação Mobile (Pixel 7)
npx playwright test --project="Mobile Chrome (Android Moto/Pixel)"

# Modo com Interface Visual
npx playwright test --ui
```

### 5. Executar a Esteira Completa com Robot Framework
```bash
robot --outputdir Automacoes/Pipeline/results Automacoes/Pipeline/suites/esteira_qa_ia.robot
```

### 6. Executar os Testes Unitários de Integração Jira/Xray
```bash
python -m unittest Automacoes/Pipeline/tests/test_jira_sync.py
```

---

## 🛡️ 5. Segurança e Governança

* **Zero Hardcoded Secrets:** Nenhuma credencial ou token reside no repositório. Todas as integrações são resolvidas via variáveis de ambiente (`.env`).
* **Proteção em Git:** O `.gitignore` de nível corporativo previne commits acidentais de arquivos `.env`, logs de execução, vídeos de falha e credenciais.

---

## 👨‍💻 Autor
Desenvolvido por **Julli Cumming**  
Especialista em Engenharia de Qualidade, Automação de Testes e TestOps  
[LinkedIn](https://www.linkedin.com/in/julli-cumming/) • [GitHub](https://github.com/Julli-Cumming)
