# Especificações Técnicas de Work Items do Azure DevOps

Este documento serve como referência para payloads JSON Patch e estruturas XML de Work Items no Azure DevOps.

---

## 1. Endpoints Base (API v7.1)

* **Consultar Work Item:**
  `GET https://dev.azure.com/{org}/{project}/_apis/wit/workitems/{id}?$expand=relations&api-version=7.1`
* **Criar Work Item:**
  `POST https://dev.azure.com/{org}/{project}/_apis/wit/workitems/${type}?api-version=7.1`
* **Atualizar / Vincular Work Item:**
  `PATCH https://dev.azure.com/{org}/{project}/_apis/wit/workitems/{id}?api-version=7.1`

Headers obrigatórios para mutações (POST/PATCH):
```http
Content-Type: application/json-patch+json
Authorization: Basic {base64(":" + PAT)}
```

---

## 2. Estrutura de Passos de Teste (`Microsoft.VSTS.TCM.Steps`)

Passos de Test Case no Azure DevOps utilizam XML indexado a partir de `id="2"`:

```xml
<steps id="0" last="3">
    <step id="2" type="ValidateStep">
        <parameterizedString isformatted="true">Dado que o usu&aacute;rio esteja na tela de checkout</parameterizedString>
        <parameterizedString isformatted="true">A tela de checkout &eacute; exibida com sucesso</parameterizedString>
        <description/>
    </step>
    <step id="3" type="ValidateStep">
        <parameterizedString isformatted="true">Quando realizar um tap no bot&atilde;o Pagar</parameterizedString>
        <parameterizedString isformatted="true">A Bottom Sheet de confirma&ccedil;&atilde;o &eacute; exibida</parameterizedString>
        <description/>
    </step>
</steps>
```

---

## 3. Relações e Vínculos (`/relations/-`)

### Vincular Bug a uma User Story Pai (`Hierarchy-Reverse`):
```json
[
  {
    "op": "add",
    "path": "/relations/-",
    "value": {
      "rel": "System.LinkTypes.Hierarchy-Reverse",
      "url": "https://dev.azure.com/{org}/{project}/_apis/wit/workItems/{storyId}",
      "attributes": {
        "comment": "Bug identificado durante o teste da User Story"
      }
    }
  }
]
```

### Vincular Test Case a uma User Story (`TestedBy-Reverse`):
```json
[
  {
    "op": "add",
    "path": "/relations/-",
    "value": {
      "rel": "Microsoft.VSTS.Common.TestedBy-Reverse",
      "url": "https://dev.azure.com/{org}/{project}/_apis/wit/workItems/{storyId}",
      "attributes": {
        "comment": "Caso de teste cobrindo a User Story"
      }
    }
  }
]
```
