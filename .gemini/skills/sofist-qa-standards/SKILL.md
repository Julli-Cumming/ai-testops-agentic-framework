---
name: sofist-qa-standards
description: Fornece padrões de qualidade TestOps QA para escrita de cenários BDD/Gherkin Web e formatação de relatórios de Bugs. Use quando precisar consultar jornadas do portal FleetLub, especificações técnicas de lubrificantes, regras de agendamento de serviços, navegadores homologados ou classificações técnicas de falhas.
---

# Padrões de Qualidade TestOps QA (QA Standards - FleetLub Web)

Esta skill orienta a aplicação dos padrões de engenharia de qualidade TestOps QA para a plataforma Web da FleetLub (Lubrificantes e Serviços Automotivos) e auditoria de software.

## Procedimento de Uso

### 1. Para Geração de Casos de Teste (Gherkin / BDD Web)
1. **Consulte a Matriz de Negócios:** Leia `references/business_matrix.md` para identificar as jornadas ativas da FleetLub Web (Busca de óleo por placa/veículo, Catálogo de viscosidades, Agendamento de troca, Checklist de 18 Itens e Checkout Web).
2. **Formate os Títulos:** Siga o padrão:
   `[TestOps QA] [<Tipo: C|R>] [FleetLub Web - <Jornada/Fluxo>] - <Objetivo do Teste>`
   * `[C]`: Caminho Funcional
   * `[R]`: Regressão
3. **Redija em Linguagem Web Desktop:** Utilize ações web como *acessar a página*, *preencher o campo*, *clicar no botão*, *selecionar no dropdown*, *abrir modal*.
4. **Gere a Tabela de Metadados:** Para cada cenário, inclua ID História, Resumo, Prioridade, Test Type (`Cucumber`), Pré-condição, Gherkin e Test Repository Folder.

### 2. Para Relatório de Bugs Web
1. **Consulte a Tabela de Navegadores:** Leia `references/browsers_table.md` para carregar as especificações do ambiente (Google Chrome, Microsoft Edge ou Mozilla Firefox em 1920x1080).
2. **Classifique Tecnicamente o Bug:** Consulte `references/bug_templates.md` e escolha estritamente uma das 17 categorias homologadas.
3. **Formate a Saída:** Garanta que a primeira linha seja `[TestOps QA][Classificação Técnica]: [Descrição]` e siga a ordem rígida de seções web sem incluir bloco de anexos no corpo do texto.
