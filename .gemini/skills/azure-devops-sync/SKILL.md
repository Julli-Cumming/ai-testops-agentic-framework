---
name: azure-devops-sync
description: Integração determinística com Azure DevOps Boards para consulta de User Stories, criação de Bugs com passos de reprodução, criação de Test Cases com passos XML e atualização de histórico. Use quando precisar interagir com Work Items do Azure DevOps via script CLI ou REST API.
---

# Azure DevOps Sync (QA Integration)

Esta skill fornece automação determinística para ler e gravar Work Items no Azure DevOps Boards usando a REST API v7.1.

## Recursos Disponíveis

* **Script Executor:** `scripts/ado_client.py`
* **Especificações e Esquemas:** `references/work_item_schemas.md`

## Comandos Operacionais

Execute o script utilizando a ferramenta `run_shell_command` no PowerShell:

### 1. Consultar Detalhes de uma User Story
Retorna título, descrição, critérios de aceite e estado da história em JSON:
```powershell
python .gemini/skills/azure-devops-sync/scripts/ado_client.py get-story --id <STORY_ID>
```

### 2. Criar um Bug Vinculado à História
Cria um Work Item de Bug, formata os passos de reprodução em HTML e estabelece relação `Hierarchy-Reverse` com a história de origem:
```powershell
python .gemini/skills/azure-devops-sync/scripts/ado_client.py create-bug --title "[TestOps QA][Funcionalidade]: Falha no Checkout" --repro-file "caminho/para/relatorio_bug.txt" --parent-id <STORY_ID>
```

### 3. Criar Test Case Estruturado com Passos XML
Converte linhas de Gherkin/BDD em blocos XML `<steps>` (`Microsoft.VSTS.TCM.Steps`) e vincula à User Story como `TestedBy-Reverse`:
```powershell
python .gemini/skills/azure-devops-sync/scripts/ado_client.py create-test-case --title "[TestOps QA] [C] [Fidelidade] - Validar Cupom" --steps-file "caminho/para/passos_gherkin.txt" --story-id <STORY_ID> --priority 1
```

### 4. Registrar Comentário ou Histórico na História
Adiciona um bloco formatado no campo de discussão (`System.History`):
```powershell
python .gemini/skills/azure-devops-sync/scripts/ado_client.py add-comment --id <STORY_ID> --comment-file "caminho/para/comentario.html"
```
