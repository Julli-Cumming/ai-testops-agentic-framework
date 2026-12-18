# Esquemas de Integração com Jira Cloud REST API v2

Este documento serve como referência para payloads JSON e operações suportadas pela API REST do Jira Cloud utilizada nos scripts do projeto.

---

## 1. Autenticação HTTP (Basic Auth)

No Jira Cloud, a autenticação básica requer:
* **Usuário:** E-mail cadastrado na conta Atlassian
* **Senha:** API Token pessoal (gerado em id.atlassian.com)
* **Cabeçalho:** `Authorization: Basic base64(email:api_token)`

```python
auth_str = f"{JIRA_EMAIL}:{JIRA_API_TOKEN}"
auth_base64 = base64.b64encode(auth_str.encode()).decode()
headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": f"Basic {auth_base64}"
}
```

---

## 2. Endpoints Principais

### Consultar Issue
* **Método:** `GET`
* **URL:** `{JIRA_URL}/rest/api/2/issue/{issueIdOrKey}`

### Criar Issue (Story Bug, Bug, Test, Test Set, Test Execution)
* **Método:** `POST`
* **URL:** `{JIRA_URL}/rest/api/2/issue`
* **Payload Base:**
```json
{
  "fields": {
    "project": {
      "key": "FLUB"
    },
    "summary": "[TestOps QA][Funcionalidade]: Descrição do problema",
    "description": "Texto estruturado do laudo ou especificação BDD...",
    "issuetype": {
      "name": "Story Bug"
    }
  }
}
```

### Vincular Issues (Issue Link)
* **Método:** `POST`
* **URL:** `{JIRA_URL}/rest/api/2/issueLink`
* **Payload Base:**
```json
{
  "type": {
    "name": "Relates"
  },
  "inwardIssue": {
    "key": "LUB-101"
  },
  "outwardIssue": {
    "key": "LUB-102"
  }
}
```

### Adicionar Comentário em Issue
* **Método:** `POST`
* **URL:** `{JIRA_URL}/rest/api/2/issue/{issueIdOrKey}/comment`
* **Payload Base:**
```json
{
  "body": "{panel:title=Cenários Gherkin Gerados pela IA|borderStyle=solid|borderColor=#ccc}\nConteúdo dos cenários BDD...\n{panel}"
}
```

---

## 3. Tipos de Issue Configurados no Projeto

| Ambiente / Finalidade | Tipo no Jira | Observação |
| :--- | :--- | :--- |
| Bug em Homologação (Padrão Automação) | `Story Bug` | Criado automaticamente pela esteira de testes contínuos quando um teste Playwright quebra. |
| Bug em Produção | `BUG` | Usado para falhas em ambiente produtivo. |
| Bug em Release / Regressão | `Erro` | Usado para defeitos encontrados em testes regressivos de release. |
| Caso de Teste | `Test` | Issue do Xray que armazena os passos de teste BDD. |
| Conjunto de Testes | `Test Set` | Issue do Xray agrupando cenários por história. |
| Execução de Teste | `Test Execution` | Issue do Xray representando uma rodada de execução. |
