---
name: jira-sync
description: Integração determinística com Jira Cloud e Xray para consulta de Histórias (User Stories), reporte de Bugs (Story Bug, BUG, Erro), adição de cenários BDD/Gherkin como comentários e criação de Test Sets e Test Executions. Use quando precisar consultar ou registrar demandas e testes no Jira.
---

# Jira & Xray Sync (QA Integration)

Esta skill fornece automação determinística para ler e gravar dados no Jira Cloud via REST API v2/v3, estruturada para o padrão de Engenharia de Qualidade da TestOps QA (FleetLub Web) com suporte a fluxos do Xray Test Management.

## Recursos Disponíveis

* **Script Executor:** `scripts/jira_client.py`
* **Especificações e Esquemas:** `references/jira_schemas.md`

## Variáveis de Ambiente Necessárias (.env)
* `JIRA_URL`: URL base da instância (ex: `https://sua-empresa.atlassian.net`)
* `JIRA_EMAIL`: E-mail da conta Atlassian
* `JIRA_API_TOKEN`: Token de API da Atlassian
* `JIRA_PROJECT_KEY`: Chave do projeto no Jira (ex: `FLUB`)
* `JIRA_BUG_ISSUE_TYPE`: Tipo de issue para bugs (padrão: `Bug`)

## Comandos Operacionais

Execute o script utilizando a ferramenta `run_shell_command` no PowerShell:

### 1. Consultar Detalhes de uma História / Demanda
Retorna resumo, descrição, critérios de aceite e status da issue em formato JSON:
```powershell
python .gemini/skills/jira-sync/scripts/jira_client.py get-issue --key <ISSUE_KEY>
```
*Exemplo:* `python .gemini/skills/jira-sync/scripts/jira_client.py get-issue --key FLUB-101`

### 2. Criar um Bug Vinculado à Demanda
Cria uma issue no Jira com a classificação TestOps QA e formatação detalhada.
Suporta os tipos: `Story Bug` (padrão - homologação), `BUG` (produção) ou `Erro` (release/regressivo):
```powershell
python .gemini/skills/jira-sync/scripts/jira_client.py create-bug --title "[TestOps QA][Funcionalidade]: Modal de agendamento não carrega" --repro-file "Automacoes/Automacao/ultimo_bug_detectado.txt" --parent-key <ISSUE_KEY> [--issue-type "Story Bug"]
```

### 3. Adicionar Cenários BDD como Comentário na História
Registra os cenários Gherkin formatados na discussão da demanda:
```powershell
python .gemini/skills/jira-sync/scripts/jira_client.py add-comment --key <ISSUE_KEY> --comment-file "caminho/para/cenarios.txt"
```

### 4. Criar Estrutura de Testes (Test, Test Set e Test Execution)
Cria as issues de teste no Jira vinculadas à história:
```powershell
python .gemini/skills/jira-sync/scripts/jira_client.py create-test-suite --story-key <ISSUE_KEY> --gherkin-file "Automacoes/Playwright/features/techlub_busca_placa.feature"
```
