---
name: playwright-automation
description: Fornece arquitetura, Page Object Model, snippets em TypeScript e boas práticas para automação de testes E2E com Playwright. Use quando precisar criar, refatorar ou converter cenários BDD/Gherkin em testes automatizados Playwright (.spec.ts) ou Page Objects (.ts).
---

# Playwright Automation (TypeScript & POM)

Esta skill orienta o desenvolvimento e manutenção da suíte de automação E2E utilizando Playwright com TypeScript no padrão de qualidade TestOps QA.

## Recursos Disponíveis

* **Padrões e Melhores Práticas:** `references/playwright_patterns.md`
* **Mapeamento BDD -> Playwright:** `references/gherkin_to_playwright.md`
* **Template de Page Object:** `assets/page_object_template.ts`
* **Template de Teste (`.spec.ts`):** `assets/spec_template.ts`

## Procedimento de Implementação

1. **Estrutura de Pastas:**
   * Mapeie telas e componentes dentro de `Automacoes/Playwright/pages/<NomePage>.ts` herdando de `BasePage`.
   * Crie especificações de teste dentro de `Automacoes/Playwright/tests/<jornada>.spec.ts`.
2. **Seletores Semânticos:**
   * Priorize sempre `page.getByRole()`, `page.getByLabel()`, `page.getByText()` ou `page.getByTestId()`.
3. **Escrita com `test.step`:**
   * Estruture cada teste refletindo fielmente os passos BDD:
     * `Dado que...`
     * `Quando...`
     * `E...`
     * `Então...`
4. **Execução de Testes (PowerShell):**
   * Rodar todos os testes: `npx playwright test`
   * Rodar no modo emulação mobile: `npx playwright test --project="Mobile Safari (iPhone SE)"`
   * Visualizar relatório: `npx playwright show-report`
