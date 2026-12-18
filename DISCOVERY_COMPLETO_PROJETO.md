# Discovery Técnico Exaustivo e Engenharia Reversa do Ecossistema de QA & IA

> **Projeto:** Infraestrutura de Agentes de IA, Automação de QA e Sincronização Azure DevOps  
> **Cliente / Padrão de Engenharia:** TestOps QA / Jornadas Mobile Fidelidade  
> **Frameworks Principais:** Gemini CLI (Agentic Framework), Playwright (TypeScript), Azure DevOps REST API v7.1, Google Gemini (Multimodal)  
> **Data do Mapeamento:** 2026  
> **Autor da Engenharia Reversa:** Arquiteto de Soluções & Engenheiro de IA  

---

## Sumário Navegável

1. [Contexto Geral, Domínio e Regras de Negócio](#1-contexto-geral-domínio-e-regras-de-negócio)
   - [1.1. Missão, Usuários e Problema Resolvido](#11-missão-usuários-e-problema-resolvido)
   - [1.2. Regras de Negócio Críticas e Domínio do Aplicativo](#12-regras-de-negócio-críticas-e-domínio-do-aplicativo)
   - [1.3. Visão do Repositório (Árvore de Diretórios Anotada)](#13-visão-do-repositório-árvore-de-diretórios-anotada)
2. [Modelo de Trabalho (Metodologia e Operação)](#2-modelo-de-trabalho-metodologia-e-operação)
   - [2.1. Metodologia Operacional e Divisão Humano-IA](#21-metodologia-operacional-e-divisão-humano-ia)
   - [2.2. Mapa Completo de Agentes, Skills, Tools e Fontes de Dados](#22-mapa-completo-de-agentes-skills-tools-e-fontes-de-dados)
3. [Fluxo Completo Real (Engenharia Reversa End-to-End)](#3-fluxo-completo-real-engenharia-reversa-end-to-end)
   - [3.1. Diagrama de Fluxo Geral (`flowchart TD`)](#31-diagrama-de-fluxo-geral-flowchart-td)
   - [3.2. Mapeamento Cronológico Passo a Passo das Etapas](#32-mapeamento-cronológico-passo-a-passo-das-etapas)
4. [Arquitetura de Agentes de IA, Prompts e Orquestração](#4-arquitetura-de-agentes-de-ia-prompts-e-orquestração)
   - [4.1. Diagrama de Sequência e Comunicação (`sequenceDiagram`)](#41-diagrama-de-sequência-e-comunicação-sequencediagram)
   - [4.2. Especificação Profunda dos Agentes Nativos](#42-especificação-profunda-dos-agentes-nativos)
5. [Técnicas, Padrões de Engenharia e Guardrails Aplicados](#5-técnicas-padrões-de-engenharia-e-guardrails-aplicados)
6. [Mapa de Ferramentas, Stack Real e Comparativo de Mercado](#6-mapa-de-ferramentas-stack-real-e-comparativo-de-mercado)
7. [Diagnóstico: Gargalos, Riscos, Dívida Técnica e Plano de Melhorias](#7-diagnóstico-gargalos-riscos-dívida-técnica-e-plano-de-melhorias)
8. [Análise Estratégica e Playbook de Replicação para Novos Projetos](#8-análise-estratégica-e-playbook-de-replicação-para-novos-projetos)

---

## 1. Contexto Geral, Domínio e Regras de Negócio

### 1.1. Missão, Usuários e Problema Resolvido

O projeto **Automação-Azure** atua como uma esteira de **Engenharia de Qualidade Contínua (QA)** e **Engenharia de Contexto para IA**, projetada para a **TestOps QA** na validação de ecossistemas móveis complexos (especificamente o ecossistema do aplicativo **Fidelidade** da Global Logistics Group e jornadas integradas).

* **Problema Resolvido:** O ciclo tradicional de QA em aplicativos de fidelidade e pagamentos móveis sofre de três grandes gargalos:
  1. *Lentidão na cobertura de BDD:* Dificuldade em cruzar exaustivamente User Stories com dezenas de combinações de regras de negócios (meios de pagamento híbridos, regras de postos e regras de cupons).
  2. *Bugs mal relatados e despadronizados:* Falhas registradas por testadores com informações incompletas, sem classificação técnica adequada, sem passos reproduzíveis e sem vínculo hierárquico à User Story no Azure DevOps.
  3. *Abismo entre BDD e Código de Automação:* Cenários Gherkin escritos no Jira/Azure Boards raramente são traduzidos em testes automatizados de forma rápida e tipada.
* **Usuários do Sistema:** Analistas de QA (manuais e automação), Engenheiros de Teste (SDET), Tech Leads de Qualidade e Product Owners (POs).
* **Objetivo:** Orquestrar agentes autônomos de IA que consomem histórias do Azure DevOps, geram especificações BDD completas, auditam evidências multimodais de bugs gerando relatórios no padrão TestOps QA e convertem o BDD diretamente em código de teste automatizado **Playwright (TypeScript)** com **Page Object Model (POM)**.

---

### 1.2. Regras de Negócio Críticas e Domínio do Aplicativo

O domínio abrange o ecossistema de conveniência, postos de combustíveis, programas de pontos e transações financeiras:

#### A. Jornadas de Negócio Homologadas
1. **Abastecimento:** Seleção de postos parceiros, escolha de bomba, seleção de combustível (ex: Gasolina Grid, Etanol, Diesel), aplicação de desconto por litro e autorização de pagamento.
2. **BR Mania:** Compras em lojas de conveniência físicas, leitura de código de barras (EAN), aplicação de cupons de produto e combos de alimentação.
3. **FleetLub:** Serviços automotivos, agendamento de troca de óleo, seleção de filtros e checkout de produtos especializados.
4. **Trocar Pontos (Loyalty):** Catálogo de recompensas, resgate de pontos acumulados Fidelidade em milhas (Smiles, Azul, Latam), vouchers e produtos.
5. **Assinatura do Clube Fidelidade:** Planos recorrentes com benefícios de aceleração de pontos e mensalidade debitada em cartão.
6. **Extrato e Histórico de Pagamentos:** Registro auditável de transações financeiras, estornos e créditos de pontuação.

#### B. Matriz de Meios de Pagamento Suportados (Simples e Híbridos)
O sistema exige que os testes cubram fluxos simples e pagamentos híbridos (split de saldo de vales com outros métodos):
* Cartão de Crédito puro (Mastercard, Visa, Elo, Hipercard, Amex)
* Cartão de Crédito + Vale
* Pix dinâmico / Copia e Cola puro
* Pix + Vale
* C2P (Click to Pay) puro e C2P + Vale
* NuPay puro e NuPay + Vale
* Apple Pay puro e Apple Pay + Vale (iOS)
* Google Pay puro e Google Pay + Vale (Android)
* ValeFidelidade (consumo integral de saldo de fidelidade)

#### C. Matriz de Cupons de Desconto
1. Cupom percentual geral.
2. Cupom de valor fixo em reais (R$).
3. Cupom com desconto aplicado por litro abastecido (ex: R$ 0,15/L).
4. Cupom restrito ao "Meu Posto" (posto favorito cadastrado).
5. Cupom geral para loja de conveniência BR Mania.
6. Cupom BR Mania percentual restrito por código EAN.
7. Cupom Perene (campanhas promocionais contínuas com regras de reuso).
8. Cupom exclusivo para linha FleetLub.
9. Cupom exclusivo para Abastecimento.

#### D. Especificação Homologada de Dispositivos (Padrão TestOps QA)
* **iOS:** iPhone SE 2020 | Display 4.7 polegadas | Resolução 1334x750 | iOS 18.1.1 | App v7.9.0
* **Android:** Moto G24 | Display 6.6 polegadas | Resolução 720x1600 | Android 14 | App v7.9.0

---

### 1.3. Visão do Repositório (Árvore de Diretórios Anotada)

```text
C:\Automacoes\Automacao-Azure\
│
├── GEMINI.md                                  # Governança de contexto primordial lida pelo Gemini CLI em todas as sessões.
├── .gemini/                                   # Diretório de configuração e inteligência do Gemini CLI.
│   ├── settings.json                          # Configuração de ferramentas MCP (@tiberriver256/mcp-server-azure-devops).
│   ├── agents/                                # Subagentes nativos de IA invocáveis com YAML frontmatter.
│   │   ├── qa-gherkin-specialist.md           # Especialista em extração de requisitos, BDD e criação de Test Cases.
│   │   ├── qa-bug-auditor.md                  # Auditor de mídias, logs e gerador de relatórios de bugs TestOps QA.
│   │   └── qa-playwright-automator.md         # Engenheiro de automação E2E em Playwright + TypeScript (POM).
│   │
│   └── skills/                                # Habilidades modulares acionadas sob demanda (Progressive Disclosure).
│       ├── sofist-qa-standards/               # Skill com regras de negócio, tabelas de cupons e dispositivos.
│       │   ├── SKILL.md                       # Ponto de entrada da skill.
│       │   └── references/                    # Documentos informativos injetados sob demanda.
│       │       ├── business_matrix.md         # Matriz exaustiva de jornadas, pagamentos e cupons.
│       │       ├── devices_table.md           # Gabaritos técnicos de iOS e Android homologados.
│       │       └── bug_templates.md           # Template visual estrito e 17 classificações técnicas.
│       │
│       ├── azure-devops-sync/                 # Skill de integração com Azure DevOps Boards e Test Plans.
│       │   ├── SKILL.md                       # Procedimentos de uso e comandos da CLI.
│       │   ├── scripts/
│       │   │   └── ado_client.py              # Script Python CLI determinístico para chamadas REST v7.1.
│       │   └── references/
│       │       └── work_item_schemas.md       # Esquemas XML (Microsoft.VSTS.TCM.Steps) e JSON Patch links.
│       │
│       └── playwright-automation/             # Skill de automação E2E web/mobile com Playwright.
│           ├── SKILL.md                       # Procedimentos de automação e comandos de execução.
│           ├── references/
│           │   ├── playwright_patterns.md     # Hierarquia de locators resilientes e asserções assíncronas.
│           │   └── gherkin_to_playwright.md   # Mapeamento de passos BDD para blocos test.step.
│           └── assets/                        # Modelos de código.
│               ├── page_object_template.ts    # Template base de Page Object.
│               └── spec_template.ts           # Template base de arquivo *.spec.ts.
│
├── Automacoes/
│   ├── Automacao/                             # Scripts Python legados e utilitários CLI com LLM direto.
│   │   ├── .env                               # Credenciais e chaves (AZURE_ORGANIZATION, PROJECT, PAT, GEMINI_API_KEY).
│   │   ├── report_bug.py                      # Script CLI Python interativo com modelo multimodal gemini-2.5-flash.
│   │   └── sync_gherkin.py                    # Script CLI Python interativo para consulta e injeção de BDD no Azure.
│   │
│   ├── Agentes/                               # Prompts originais brutos em Markdown (legado de referência).
│   │   ├── qa-bug-agent.md                    # Prompt original de abertura de bugs TestOps QA.
│   │   └── qa-gherkin-agent.md                # Prompt original de cenários Gherkin Fidelidade.
│   │
│   └── Playwright/                            # Projeto moderno de automação de testes E2E em TypeScript.
│       ├── package.json                       # Dependências (@playwright/test, typescript, @types/node).
│       ├── tsconfig.json                      # Configuração TypeScript estrita (ES2022, commonjs).
│       ├── playwright.config.ts               # Configuração multi-projeto (Desktop, Mobile Safari, Mobile Chrome).
│       ├── pages/                             # Implementação do Page Object Model.
│       │   ├── BasePage.ts                    # Classe abstrata com utilitários de navegação, modais e alerts.
│       │   ├── LoginPage.ts                   # Mapeamento da tela de login e ações de autenticação.
│       │   └── AbastecimentoPage.ts           # Mapeamento do fluxo de seleção de bomba, combustível e pagamento.
│       └── tests/                             # Suíte de testes automatizados.
│           └── abastecimento.spec.ts          # Teste funcional de Abastecimento estruturado com test.step.
│
└── .vscode/
    └── settings.json                          # Configurações de exibição de caracteres do editor.
```

---

## 2. Modelo de Trabalho (Metodologia e Operação)

### 2.1. Metodologia Operacional e Divisão Humano-IA

O repositório opera sob um modelo híbrido **Human-in-the-Loop (HITL) orientado a Agentes Especialistas**, estruturado em três papéis:

1. **O Humano (Analista de QA / Usuário):**
   * *Entrada:* Fornece o ID do item de trabalho no Azure DevOps (ex: Story `#4520`), ou fornece uma descrição informal de um erro acompanhada de anexos de evidência (screenshot ou gravação de tela `.mp4`).
   * *Aprovação (Gatekeeper):* Revisa os cenários BDD propostos pela IA antes da criação no Azure DevOps. Valida o relatório de bug gerado antes do registro como item de trabalho real no Boards.
   * *Execução de Código:* Dispara suítes de teste Playwright localmente ou aciona a esteira CI/CD.

2. **O Orquestrador (Gemini CLI - Sessão Principal):**
   * Interpreta intenções em linguagem natural.
   * Carrega continuamente o arquivo de governança `GEMINI.md`.
   * Roteia tarefas complexas e turn-intensive para os subagentes dedicados (`@qa-gherkin-specialist`, `@qa-bug-auditor`, `@qa-playwright-automator`) para preservar a janela de contexto principal.

3. **Os Subagentes e Skills de IA:**
   * Executam de forma especializada e descartável, consultando referências locais sob demanda (*Progressive Disclosure*) e executando scripts determinísticos via shell.

---

### 2.2. Mapa Completo de Agentes, Skills, Tools e Fontes de Dados

| Identificador | Tipo | Localização | Conexões / Consumo | Formato dos Dados | Justificativa Arquitetural e de Negócio |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`qa-gherkin-specialist`** | Subagente | `.gemini/agents/qa-gherkin-specialist.md` | Consome `azure-devops-sync` e `sofist-qa-standards`. | Markdown, JSON (via `ado_client.py`). | Isola o raciocínio de análise de critérios de aceite e expansão combinatória de testes sem lotar o chat principal. |
| **`qa-bug-auditor`** | Subagente | `.gemini/agents/qa-bug-auditor.md` | Consome `sofist-qa-standards` e `azure-devops-sync`. | Multimodal (vídeo/imagem) + Texto. | Garante que nenhuma falha seja aberta no Azure DevOps sem respeitar os 17 tipos técnicos e o layout estrito TestOps QA. |
| **`qa-playwright-automator`** | Subagente | `.gemini/agents/qa-playwright-automator.md` | Consome `playwright-automation` e código em `Automacoes/Playwright/`. | Código TypeScript (`.ts`, `.spec.ts`). | Especializado em transformar especificações em código de automação orientado a Page Objects sem erros de tipagem. |
| **`sofist-qa-standards`** | Skill | `.gemini/skills/sofist-qa-standards/` | Acionada pelos agentes de Gherkin e Bug. | Documentação Markdown de referência. | Separa regras de negócio voláteis (cupons, novos meios de pagamento) do prompt dos agentes, economizando tokens. |
| **`azure-devops-sync`** | Skill | `.gemini/skills/azure-devops-sync/` | Executa `ado_client.py`. Conecta à API do Azure DevOps. | JSON Patch, XML (`Microsoft.VSTS.TCM.Steps`), REST v7.1. | Fornece execução determinística para chamadas de API, evitando que a LLM invente parâmetros HTTP. |
| **`playwright-automation`** | Skill | `.gemini/skills/playwright-automation/` | Fornece templates e padrões para o agente de automação. | Templates TypeScript e guias de seletores. | Padroniza a criação de Page Objects e garante uso de seletores resilientes e acessíveis. |
| **`ado_client.py`** | Tool / Script | `.gemini/skills/azure-devops-sync/scripts/` | Consome `.env` e REST API do Azure DevOps. | CLI com argumentos (`argparse`), saída JSON. | Bridge confiável entre o ambiente local do agente e o servidor em nuvem da Microsoft. |
| **Azure DevOps Boards** | Fonte de Dados Externa | Nuvem Microsoft (`dev.azure.com`) | Consumido via `ado_client.py` e MCP Server. | JSON REST API v7.1. | Fonte única da verdade para User Stories, Bugs, Tasks e Test Plans do cliente. |
| **Arquivo `.env`** | Fonte de Dados Local | `Automacoes/Automacao/.env` | Lida por `ado_client.py`, `report_bug.py`, `sync_gherkin.py`. | Chave=Valor em texto puro. | Centraliza segredos e parâmetros de conexão sem expor tokens nos arquivos versionados. |

---

## 3. Fluxo Completo Real (Engenharia Reversa End-to-End)

### 3.1. Diagrama de Fluxo Geral (`flowchart TD`)

```mermaid
flowchart TD
    classDef userStyle fill:#f9f,stroke:#333,stroke-width:2px;
    classDef agentStyle fill:#bbf,stroke:#333,stroke-width:1px;
    classDef skillStyle fill:#dfd,stroke:#333,stroke-width:1px;
    classDef externalStyle fill:#ffd,stroke:#333,stroke-width:1px;

    User([Usuário / Analista QA]):::userStyle -->|Solicita BDD ou reporta Falha| CLI[Gemini CLI Main Session]
    CLI -->|Carrega Governança| GEMINI_MD[GEMINI.md]

    %% Fluxo de BDD e Test Cases
    CLI -->|Delega geração BDD| GherkinAgent[qa-gherkin-specialist]:::agentStyle
    GherkinAgent -->|Ativa regras| SkillTestOps QA[Skill: sofist-qa-standards]:::skillStyle
    SkillTestOps QA -->|Lê| BizMatrix[references/business_matrix.md]
    GherkinAgent -->|Ativa sincronização| SkillADO[Skill: azure-devops-sync]:::skillStyle
    SkillADO -->|Executa get-story| ADO_Client[scripts/ado_client.py]
    ADO_Client -->|REST GET /workitems/id| AzureCloud[(Azure DevOps Boards)]:::externalStyle
    AzureCloud -->|Retorna Título, Descrição, AC| ADO_Client
    ADO_Client -->|JSON da História| GherkinAgent
    GherkinAgent -->|Gera Cenários BDD| BDD_Output[/Cenários Gherkin Gerados/]
    
    User -->|Aprova Cenários| ApprBDD{Criar Test Cases?}
    ApprBDD -->|Sim| ADO_Client2[scripts/ado_client.py create-test-case]
    ADO_Client2 -->|POST $Test Case com XML Steps| AzureCloud
    ApprBDD -->|Não / Automatizar| PlaywrightAgent[qa-playwright-automator]:::agentStyle

    %% Fluxo de Automação Playwright
    PlaywrightAgent -->|Ativa padrões| SkillPW[Skill: playwright-automation]:::skillStyle
    SkillPW -->|Lê| PW_Ref[references/playwright_patterns.md]
    PlaywrightAgent -->|Cria/Atualiza| PageObjects[Automacoes/Playwright/pages/*.ts]
    PlaywrightAgent -->|Gera Spec com test.step| SpecFile[Automacoes/Playwright/tests/*.spec.ts]
    User -->|Executa Testes| PW_Runner[npx playwright test]
    PW_Runner -->|Emulação Mobile/Desktop| BrowserEngines[(Chromium / WebKit)]

    %% Fluxo de Auditoria e Abertura de Bug
    User -->|Envia Evidência Vídeo/Img + Relato| BugAgent[qa-bug-auditor]:::agentStyle
    BugAgent -->|Consulta Gabaritos| DevicesRef[references/devices_table.md]
    BugAgent -->|Consulta Classificações| BugTempRef[references/bug_templates.md]
    BugAgent -->|Audita falha e formata| BugReport[/Relatório no Padrão TestOps QA/]
    User -->|Confirma Abertura| ADO_Bug[scripts/ado_client.py create-bug]
    ADO_Bug -->|POST $Bug + Hierarchy-Reverse Link| AzureCloud
    AzureCloud -->|Retorna ID e Link do Bug| User
```

---

### 3.2. Mapeamento Cronológico Passo a Passo das Etapas

#### Etapa 1: Ingestão de Requisitos da História
* **Objetivo:** Coletar os dados mais atualizados de uma User Story no Azure DevOps para orientar a modelagem de testes.
* **Onde acontece:** `ado_client.py` na função `get_story(story_id)`.
* **Entrada:** Argumento `--id <STORY_ID>`.
* **Saída:** Objeto JSON estruturado com campos: `id`, `title`, `description`, `acceptance_criteria` e `state`.
* **Gatilhos / Decisão:** O analista fornece o ID da história na chamada ao `@qa-gherkin-specialist`. Se o ID não existir ou o PAT estiver expirado, o script encerra com código de erro 1 e payload explicativo.
* **Tecnologias & Padrões:** Basic Auth via PAT codificado em Base64, timeout explícito de 20 segundos e tratamento seguro de exceções de rede.

#### Etapa 2: Síntese de Cenários BDD e Expansão da Matriz de Cobertura
* **Objetivo:** Gerar casos de teste cobrindo caminhos funcionais (`[C]`) e de regressão (`[R]`), garantindo que a funcionalidade seja testada contra pagamentos híbridos e cupons.
* **Onde acontece:** Prompt do subagente `qa-gherkin-specialist.md` cruzado com `business_matrix.md`.
* **Entrada:** JSON da história + contexto de negócio de `business_matrix.md`.
* **Saída:** Tabela de metadados TestOps QA com especificações em formato Cucumber/Gherkin escritas em português mobile (*tap*, *bottom sheet*, *snackbar*).
* **Tecnologias & Padrões:** Engenharia de prompt orientada a regras rígidas de nomenclatura (`[TestOps QA] [<Tipo>] [<Jornada> - <Meio de Pagamento>] - <Objetivo>`).

#### Etapa 3: Persistência de Casos de Teste Estruturados no Azure DevOps
* **Objetivo:** Registrar o caso de teste formalmente no Azure DevOps Test Plans, com passos de validação divididos entre ação e resultado esperado, vinculando-o à história de origem.
* **Onde acontece:** `ado_client.py` nas funções `gherkin_para_xml_passos(texto)` e `create_test_case(...)`.
* **Entrada:** Arquivo de passos Gherkin, título do caso e `--story-id`.
* **Saída:** Work Item do tipo `Test Case` criado com o campo `Microsoft.VSTS.TCM.Steps` preenchido em XML indexado (`<steps id="0" last="N">`) e relação `Microsoft.VSTS.Common.TestedBy-Reverse` apontando para a história pai.
* **Tecnologias & Padrões:** Parser XML via `xml.etree.ElementTree`, sanitização HTML de caracteres especiais (`html.escape`), JSON Patch HTTP POST.

#### Etapa 4: Tradução para Automação E2E com Playwright
* **Objetivo:** Implementar o teste automatizado correspondente ao BDD aprovado.
* **Onde acontece:** Subagente `qa-playwright-automator.md` utilizando referências da skill `playwright-automation`.
* **Entrada:** Passos do BDD.
* **Saída:** Classe de Page Object em `Automacoes/Playwright/pages/` e especificação em `Automacoes/Playwright/tests/*.spec.ts`.
* **Tecnologias & Padrões:** TypeScript estrito, Page Object Model herdando de `BasePage`, seletores semânticos (`getByRole`), blocos declarativos `test.step`, e asserções assíncronas com auto-waiting.

#### Etapa 5: Auditoria de Falhas e Abertura de Bug Vinculado
* **Objetivo:** Analisar vídeos ou screenshots de falhas ocorridas no app, validar contra o BDD e abrir o bug com os dados de reprodução e dados do aparelho homologado.
* **Onde acontece:** Subagente `qa-bug-auditor.md` e ferramenta `ado_client.py create-bug`.
* **Entrada:** Relato do testador + anexo de mídia + ID da história de origem.
* **Saída:** Relatório no formato estrito TestOps QA e Work Item de Bug registrado no Azure DevOps com relação de filho para pai (`System.LinkTypes.Hierarchy-Reverse`).
* **Tecnologias & Padrões:** Classificação obrigatória dentro de 1 das 17 categorias técnicas TestOps QA e preenchimento determinístico dos blocos de hardware iOS (iPhone SE 2020) ou Android (Moto G24).

---

## 4. Arquitetura de Agentes de IA, Prompts e Orquestração

### 4.1. Diagrama de Sequência e Comunicação (`sequenceDiagram`)

```mermaid
sequenceDiagram
    autonumber
    actor QA as Analista de QA
    participant Main as Gemini CLI (Orquestrador)
    participant Specialist as @qa-gherkin-specialist
    participant Auditor as @qa-bug-auditor
    participant Automator as @qa-playwright-automator
    participant ADO as ado_client.py (Tool)
    participant Azure as Azure DevOps API
    participant Disk as Sistema de Arquivos Local

    %% Fluxo de BDD
    QA->>Main: "@qa-gherkin-specialist Analise a história #4520"
    Main->>Specialist: Delega tarefa via invoke_agent
    Specialist->>ADO: Executa get-story --id 4520
    ADO->>Azure: GET /_apis/wit/workitems/4520
    Azure-->>ADO: Retorna dados da User Story
    ADO-->>Specialist: JSON da história
    Specialist->>Disk: Lê .gemini/skills/sofist-qa-standards/references/business_matrix.md
    Disk-->>Specialist: Matriz de Pagamentos e Cupons
    Specialist-->>Main: Cenários BDD estruturados no padrão TestOps QA
    Main-->>QA: Apresenta cenários para aprovação

    %% Fluxo de Automação
    QA->>Main: "@qa-playwright-automator Automatize os cenários da história #4520"
    Main->>Automator: Delega geração de código E2E
    Automator->>Disk: Lê pages/ e tests/
    Disk-->>Automator: Estrutura atual de POM
    Automator->>Disk: Cria/Atualiza pages/AbastecimentoPage.ts
    Automator->>Disk: Cria tests/abastecimento.spec.ts
    Automator-->>Main: Código Playwright (TypeScript) implementado
    Main-->>QA: Entrega teste pronto e comando para rodar

    %% Fluxo de Bug
    QA->>Main: "@qa-bug-auditor Audite o vídeo falha.mp4 e abra bug na história #4520"
    Main->>Auditor: Delega auditoria multimodal
    Auditor->>Disk: Lê references/bug_templates.md e devices_table.md
    Auditor-->>Main: Relatório de Bug TestOps QA formatado
    Main->>QA: Solicita confirmação de envio ao Azure
    QA->>Main: "Confirmado, pode criar"
    Main->>ADO: Executa create-bug --title ... --repro-file ... --parent-id 4520
    ADO->>Azure: POST /workitems/$Bug com link Hierarchy-Reverse
    Azure-->>ADO: Retorna Bug #9876 criado
    ADO-->>Main: ID e URL do Bug
    Main-->>QA: Confirmação com link do Bug no Azure Boards
```

---

### 4.2. Especificação Profunda dos Agentes Nativos

#### Agente 1: `qa-gherkin-specialist`
* **Arquivo:** `.gemini/agents/qa-gherkin-specialist.md`
* **Tipo de Orquestração:** Especialista de Domínio / Roteador de Requisitos.
* **Ferramentas Permitidas:** `read_file`, `run_shell_command`, `glob`, `grep_search`.
* **Diretrizes e Persona:** Atua como QA Sênior da TestOps QA especializado nas jornadas Fidelidade. Cruza cada requisito com a matriz de 13 meios de pagamento e 9 tipos de cupom.
* **Restrições Rígidas:**
  1. O título do cenário deve OBRIGATORIAMENTE seguir o padrão `[TestOps QA] [<Tipo>] [<Jornada> - <Meio de Pagamento/Fluxo>] - <Objetivo>`.
  2. Nunca utilizar verbos desktop genéricos ("clicar"); utilizar terminologia mobile (*tap*, *arrastar para atualizar*, *bottom sheet*).
  3. Toda User Story deve gerar no mínimo cenários funcionais (`[C]`) e de regressão (`[R]`).

#### Agente 2: `qa-bug-auditor`
* **Arquivo:** `.gemini/agents/qa-bug-auditor.md`
* **Tipo de Orquestração:** Auditor Crítico / Especialista em Validação e Conformidade.
* **Ferramentas Permitidas:** `read_file`, `run_shell_command`, `glob`, `grep_search`.
* **Diretrizes e Persona:** Atua como Auditor de Qualidade Sênior. Inspeciona evidências multimodais e aponta contradições entre o comportamento observado e a especificação BDD.
* **Restrições Rígidas:**
  1. A primeira linha da saída DEVE ser `[TestOps QA][Classificação Técnica]: [Descrição]`.
  2. Classificação restrita a 1 das 17 categorias homologadas.
  3. Não deve existir seção de anexos/evidências dentro do corpo do relatório.
  4. Dados de dispositivo devem ser injetados a partir da tabela oficial (iPhone SE ou Moto G24).

#### Agente 3: `qa-playwright-automator`
* **Arquivo:** `.gemini/agents/qa-playwright-automator.md`
* **Tipo de Orquestração:** Engenheiro de Implementação / Gerador de Código Tipado.
* **Ferramentas Permitidas:** `read_file`, `write_file`, `replace`, `run_shell_command`, `glob`, `grep_search`.
* **Diretrizes e Persona:** SDET especialista em Playwright e TypeScript. Transforma os passos Given/When/Then em métodos de classes Page Object e asserções web-first.
* **Restrições Rígidas:**
  1. Proibido o uso de tipos `any`.
  2. Locators nunca devem residir diretamente dentro dos testes `.spec.ts`; devem pertencer exclusivamente aos Page Objects.
  3. Proibido o uso de timeouts fixos (`page.waitForTimeout`); usar auto-waiting e `expect().toBeVisible()`.

---

## 5. Técnicas, Padrões de Engenharia e Guardrails Aplicados

| Técnica / Padrão | Onde foi Aplicado | Por que foi Escolhido (Problema Resolvido) | Impacto se For Removido |
| :--- | :--- | :--- | :--- |
| **Progressive Disclosure** | Arquitetura `.gemini/skills/` (`references/` e `assets/`). | Mantém os prompts base e o `GEMINI.md` limpos (<500 linhas), carregando tabelas de cupons e dispositivos somente quando a tarefa exige. | Esgotamento precoce da janela de contexto do Gemini, custos elevados por mensagem e perda de foco do modelo. |
| **Princípio do Menor Privilégio em Tools** | YAML frontmatter (`tools: [...]`) em `.gemini/agents/`. | Restringe os agentes de Gherkin e Bug a ferramentas de leitura e shell controlado, impedindo que editem código arbitrariamente. | Risco de um agente de BDD corromper arquivos de código ou alterar configurações indevidas do projeto. |
| **Page Object Model (POM)** | `Automacoes/Playwright/pages/` e `tests/`. | Separa a lógica de localização de elementos na tela da lógica de fluxo do teste. Centraliza seletores em um único ponto. | Testes duplicados, alta fragilidade a mudanças de layout e esforço multiplicado na manutenção de scripts. |
| **Seletores Semânticos / Acessíveis** | Classes Page Object (`getByRole`, `getByLabel`). | Prioriza seletores que refletem a experiência real do usuário e padrões de acessibilidade (ARIA), em detrimento de IDs internos ou CSS classes. | Testes quebram a cada novo build onde o bundler minifica ou altera classes CSS (ex: CSS Modules / Tailwind). |
| **Deterministic CLI Bridge** | `ado_client.py` na skill `azure-devops-sync`. | Evita que a LLM construa requisições HTTP REST manuais onde erros de sintaxe ou de codificação de URL causariam falhas imprevisíveis. | Falhas constantes de API (erros 400 e 401) e risco de envio de payloads mal formatados para o Azure Boards. |
| **XML Parameterized Steps** | Conversor `gherkin_para_xml_passos()` em `ado_client.py`. | Converte BDD em XML nativo aceito pelo Azure Test Plans (`Microsoft.VSTS.TCM.Steps`), dividindo ação e resultado esperado. | Casos de teste no Azure DevOps ficariam em branco ou seriam registrados como texto bruto não executável no módulo de testes. |
| **Rastreabilidade Bidirecional (Hierarchy Links)** | Operações JSON Patch em `ado_client.py`. | Conecta bugs diretamente como filhos da User Story (`Hierarchy-Reverse`) e Test Cases como verificadores (`TestedBy-Reverse`). | Perda de rastreabilidade na gestão de qualidade; bugs ficam órfãos no backlog sem contexto de qual sprint ou história falhou. |
| **Web-First Auto-Waiting Assertions** | `playwright_patterns.md` e specs do Playwright. | Elimina *flakiness* garantindo que asserções esperem automaticamente a renderização, animações ou respostas de rede antes de falhar. | Testes intermitentes (falsos positivos) que falham aleatoriamente em ambientes de integração contínua (CI). |

---

## 6. Mapa de Ferramentas, Stack Real e Comparativo de Mercado

### 6.1. Inventário da Stack Tecnológica Atual

* **Linguagens:** TypeScript (v5.6+), Python (v3.13), Markdown (CommonMark/GitHub Flavored), XML/HTML (Azure Payloads).
* **Framework de Testes E2E:** `@playwright/test` (v1.49+).
* **Protocolos e APIs:** Model Context Protocol (MCP), Azure DevOps Services REST API v7.1 (Work Item Tracking & Test Management).
* **SDK de IA:** Google Generative AI / Gemini API via Gemini CLI e `google.generativeai` / `google-genai`.
* **Modelos LLM:** `gemini-2.5-flash` (Raciocínio ágil, multimodalidade para áudio/vídeo/imagem e geração estruturada).

---

### 6.2. Comparativo de Mercado com Alternativas

#### 1. Framework de Automação de Testes: Playwright vs Alternativas

| Ferramenta Usada | Função no Fluxo | Alternativas de Mercado | Como o Projeto Mudaria | Prós e Contras | Quando Trocar |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Playwright (TypeScript)** | Automação E2E com emulação móvel e desktop, captura de traces e Page Objects. | **1. Cypress** (JavaScript/TypeScript)<br>**2. Appium** (Mobile Nativo)<br>**3. Selenium WebDriver** | **Se Cypress:** Sem suporte nativo multi-aba ou WebKit autêntico; configuração de mobile mais restrita.<br>**Se Appium:** Permitiria automação do APK/IPA real instalado no emulador Android Studio ou dispositivo físico via ADB/Xcode. | **Playwright:** (+) Rápido, auto-waiting nativo, emulação de telas leve. (-) Não testa binário nativo compilado (apenas Web/WebView/PWA).<br>**Appium:** (+) Testa o app nativo real. (-) Extremamente lento, setup pesado. | Trocar para **Appium** se os testes exigirem validação de componentes de hardware nativo profundo (biometria facial nativa, Bluetooth de bomba de combustível físico ou SDKs proprietários não expostos em web). |

#### 2. Integração com Azure DevOps: REST API Python (`ado_client.py`) vs Alternativas

| Ferramenta Usada | Função no Fluxo | Alternativas de Mercado | Como o Projeto Mudaria | Prós e Contras | Quando Trocar |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Script Python REST API v7.1 (`ado_client.py`)** | Leitura e escrita determinística de Work Items e Test Cases via CLI. | **1. Azure CLI (`az devops`)**<br>**2. Azure DevOps Node.js SDK (`azure-devops-node-api`)**<br>**3. Servidor MCP Dedicado (@azure-devops/mcp)** | **Se Azure CLI:** Exigiria instalação prévia do utilitário `az` e login via browser no SO da máquina.<br>**Se MCP Puro:** O modelo de IA faria as chamadas diretamente via tool calling sem depender de script intermediário. | **Script Atual:** (+) Leve, determinístico, não depende de login de sessão interativa, trata XML customizado. (-) Requer manutenção local do script Python. | Migrar totalmente para **MCP Server (@azure-devops/mcp)** quando a infraestrutura de rede permitir execução estável de stdio sem restrições de permissão de scripts no PowerShell. |

#### 3. Orquestração de Agentes: Gemini CLI vs Alternativas

| Ferramenta Usada | Função no Fluxo | Alternativas de Mercado | Como o Projeto Mudaria | Prós e Contras | Quando Trocar |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Gemini CLI (Native Subagents & Skills)** | Governança de contexto, roteamento de prompts, isolamento de agentes e chamadas locais. | **1. CrewAI** (Python)<br>**2. LangGraph** (Python/JS)<br>**3. Claude Code / Cursor Rules** | **Se CrewAI / LangGraph:** Os agentes seriam instanciados via código Python em um loop com memória vetorial própria e banco SQLite de estado. | **Gemini CLI:** (+) Rápido, integrado ao terminal do desenvolvedor, suporte nativo multimodal para vídeos pesados. (-) Acoplado ao ecossistema Gemini. | Trocar para **LangGraph** se a esteira precisar ser transformada em uma aplicação Web autônoma (SaaS) independente do terminal do analista de testes. |

---

## 7. Diagnóstico: Gargalos, Riscos, Dívida Técnica e Melhorias

### 7.1. Gargalos de Performance, Latência e Custo
1. **Processamento Multimodal de Vídeos Longos:** No script `report_bug.py`, vídeos de gravação de tela em alta resolução (.mp4) são enviados integralmente para a File API do Gemini. Em gravações acima de 1 minuto, a latência de processamento no servidor da Google antes da inferência varia de 15 a 45 segundos.
2. **Duplicação de Contexto em Prompts Legados:** A existência de `Automacoes/Agentes/qa-bug-agent.md` e `qa-gherkin-agent.md` em paralelo aos novos `.gemini/agents/` cria redundância informativa caso alguém utilize as pastas antigas.
3. **Falta de Cache em Consultas Recorrentes ao Azure:** Múltiplas invocações para a mesma história (#4520) realizam requisições HTTP completas repetidas.

### 7.2. Pontos Únicos de Falha (SPOF) e Fragilidades de Resiliência
1. **Dependência de PAT Único:** O `AZURE_PAT` configurado no `.env` possui data de expiração. Se o token expirar, todas as automações de sincronização falham silenciosamente ou geram HTTP 401.
2. **Ambiente de Execução Windows (PowerShell Execution Policy):** A política de segurança padrão do PowerShell no Windows (`PSSecurityException`) bloqueou chamadas diretas de scripts `.ps1` do Node/npx. O ambiente requer permissão explícita de execução (`Set-ExecutionPolicy -Scope Process Bypass`).
3. **Acoplamento a IDs de História Manuais:** O fluxo depende de o operador humano digitar o ID correto da história; não há busca semântica ativa por histórias na sprint atual.

### 7.3. Riscos de Qualidade e Segurança
1. **Manipulação de Segredos em Texto Puro no `.env`:** O arquivo `.env` na pasta `Automacoes/Automacao/` contém chaves reais. Deve-se garantir que o arquivo esteja categoricamente no `.gitignore` e que nunca seja commitado.
2. **Alucinação em Seletores de Interface:** O agente `@qa-playwright-automator` infere seletores a partir de descrições BDD. Se o desenvolvedor do frontend alterar o rótulo do botão de *"Abastecer Agora"* para *"Iniciar Abastecimento"*, o teste falhará sem que haja um arquivo de dicionário centralizado de IDs de automação sincronizado com o time de desenvolvimento.

---

### 7.4. Plano de Melhorias Priorizado

| Prazo | Ação de Melhoria | Impacto | Esforço |
| :--- | :--- | :--- | :--- |
| **Curto Prazo (Sprints 1-2)** | **Sanitização de Legados:** Arquivar os arquivos soltos em `Automacoes/Agentes/` para consolidar toda a inteligência em `.gemini/agents/` e `.gemini/skills/`. | Médio | Baixo (1 dia) |
| **Curto Prazo (Sprints 1-2)** | **Pre-commit Hook para Segurança:** Criar hook no Git para bloquear commits acidentais de arquivos `.env` ou chaves de API. | Crítico | Baixo (0.5 dia) |
| **Médio Prazo (Sprints 3-4)** | **Injeção de Test-IDs Compartilhados:** Criar um arquivo TypeScript compartilhado (`constants/testIds.ts`) com as tags de automação (`data-testid`) alinhadas com o time de desenvolvimento mobile. | Alto | Médio (3 dias) |
| **Médio Prazo (Sprints 3-4)** | **Migração Completa dos Scripts Legados:** Descontinuar o uso da biblioteca legada `google-generativeai` em `report_bug.py` e `sync_gherkin.py`, unificando a execução no cliente novo `google-genai` e via subagentes CLI. | Médio | Médio (2 dias) |
| **Longo Prazo (Sprints 5+)** | **Pipeline CI/CD no Azure Pipelines:** Criar pipeline YAML no Azure DevOps para rodar os testes Playwright a cada Pull Request e postar os resultados diretamente na User Story via API. | Crítico | Alto (5 dias) |
| **Longo Prazo (Sprints 5+)** | **Esteira de Avaliação Contínua de Prompts (Evals):** Implementar suíte de testes sintéticos para os agentes de BDD, avaliando taxa de acerto na cobertura de cupons e conformidade com o gabarito TestOps QA. | Alto | Alto (1 semana) |

---

## 8. Análise Estratégica e Playbook de Replicação para Novos Projetos

Este playbook ensina como pegar esta exata arquitetura e aplicá-la em um **novo projeto** (ex: um sistema Web de E-commerce, um Core Bancário ou um app de Logística).

### 8.1. Passo a Passo de Implementação do Zero

```mermaid
flowchart LR
    Fase1[Fase 1: Governança & Contexto] --> Fase2[Fase 2: Skills & Domínio]
    Fase2 --> Fase3[Fase 3: Ferramentas & APIs]
    Fase3 --> Fase4[Fase 4: Agentes Nativos]
    Fase4 --> Fase5[Fase 5: Automação E2E & CI]
```

#### Fase 1: Fundação de Governança
1. Crie o arquivo raiz `GEMINI.md` no novo repositório.
2. Defina quem é o cliente, quais são os padrões de escrita (ex: títulos de bugs, idioma), regras de segurança e estrutura de diretórios.
3. Crie a pasta `.gemini/` e configure o `.gemini/settings.json` com os MCPs do ecossistema do cliente (ex: Jira, Azure DevOps, GitHub Issues).

#### Fase 2: Modularização de Conhecimento em Skills
1. Crie a pasta `.gemini/skills/<dominio>-standards/`.
2. Não coloque regras gigantes no prompt do agente. Crie arquivos em `references/`:
   * `regras_negocio.md`: Dicionário de produtos, permissões, perfis de usuário.
   * `matriz_erros.md`: Categorias técnicas esperadas pela equipe de suporte/dev.
   * `templates_saida.md`: O formato exato que a engenharia exige.
3. Escreva o `SKILL.md` definindo os gatilhos claros na descrição para acionamento sob demanda.

#### Fase 3: Construção da Ponte de Ferramentas (Bridge Determinística)
1. Crie uma pasta `scripts/` dentro da skill de integração.
2. Implemente um script CLI tipado em Python ou Node.js que receba argumentos de linha de comando (`argparse` ou `commander`).
3. O script deve cuidar de:
   * Leitura de credenciais do `.env`.
   * Montagem dos cabeçalhos de autenticação e parâmetros de URL.
   * Retorno padronizado em JSON com `{ "status": "success", ... }` para a LLM ler com facilidade.

#### Fase 4: Especialização dos Subagentes Nativos
1. Crie os arquivos em `.gemini/agents/<nome-do-agente>.md`.
2. Configure o YAML frontmatter obrigatório:
   ```yaml
   ---
   name: <slug-do-agente>
   description: <O que faz e QUANDO o orquestrador deve chamar>
   tools:
     - read_file
     - run_shell_command
   model: inherit
   ---
   ```
3. Escreva o corpo do agente focando na persona, nas proibições estritas e no formato de saída.

#### Fase 5: Estruturação da Automação de Testes
1. Inicialize o projeto de teste na linguagem escolhida (ex: `Automacoes/Playwright/`).
2. Configure o `playwright.config.ts` com relatórios e configurações de ambiente.
3. Crie uma classe abstrata `BasePage.ts` e derive as páginas específicas (`pages/`).
4. Desenvolva os testes em `tests/` utilizando blocos declarativos compatíveis com os passos do BDD (`test.step`).

---

### 8.2. Armadilhas e Erros Críticos a Evitar

1. **Superlotação de Contexto (Context Stuffing):**
   * *Erro:* Colocar toda a matriz de negócio dentro do prompt principal ou no `GEMINI.md`.
   * *Solução:* Mantenha o `GEMINI.md` conciso e delegue regras específicas para arquivos em `references/` dentro de skills. O Gemini CLI só deve ler o arquivo quando for utilizá-lo.
2. **Confiar em Chamadas de API Livres pela LLM:**
   * *Erro:* Mandar a LLM gerar comandos `curl` soltos em tempo de execução para APIs corporativas.
   * *Solução:* Encapsule toda integração em scripts determinísticos com parâmetros validados. A LLM apenas preenche os parâmetros e chama o script via shell.
3. **Falta de Frontmatter Válido nos Agentes:**
   * *Erro:* Deixar arquivos `.md` soltos em pastas comuns achando que o CLI os reconhecerá como subagentes.
   * *Solução:* Devem ficar estritamente em `.gemini/agents/` com os campos `name:`, `description:` e `tools:` em YAML frontmatter fechado com `---`.

---

### 8.3. Trilha de Estudos Recomendada para o Time

Para manter e evoluir este repositório, os novos membros da equipe de QA e Engenharia devem dominar:
1. **Model Context Protocol (MCP):** Arquitetura aberta da Anthropic/Google para conexão de ferramentas a agentes de IA via JSON-RPC/stdio.
2. **Progressive Disclosure em Engenharia de Prompt:** Técnicas de carregamento modular de contexto para modelos de linguagem.
3. **Playwright Avançado com TypeScript:** Page Object Model, fixtures personalizadas, network intercepting e emulação de dispositivos.
4. **Azure DevOps Work Item Tracking REST API:** Operações JSON Patch, relacionamento hierárquico entre itens e esquema XML de passos de teste (`TCM.Steps`).
5. **Modelos Multimodais (Gemini File API):** Mecanismos de upload e inferência em arquivos de vídeo e áudio para auditoria automática de interface.

---

### 8.4. Visão de Evolução dos Agentes

* **Unificar ou Manter Separado?** A separação em 3 agentes (`qa-gherkin-specialist`, `qa-bug-auditor`, `qa-playwright-automator`) provou ser ideal. Unificá-los em um único mega-agente causaria conflito de personas (um foca em documentação e regras de negócio, o outro em falhas e o terceiro em sintaxe TypeScript).
* **Novo Agente Sugerido 1 (`qa-contract-tester`):**
  * *Por quê:* Validar as chamadas de rede que ocorrem por trás do aplicativo móvel, consumindo especificações Swagger/OpenAPI do BFF (Backend for Frontend) para verificar se o erro observado na interface é uma falha de layout ou uma quebra de contrato de API (erros 500/400).
* **Novo Agente Sugerido 2 (`qa-ci-monitor`):**
  * *Por quê:* Monitorar a execução dos testes no Azure Pipelines, baixar os relatórios de falha do Playwright (`trace.zip`), inspecionar screenshots de erro e abrir automaticamente o Bug correspondente no Azure Boards vinculado à build quebrada.
