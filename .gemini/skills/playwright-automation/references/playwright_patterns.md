# Padrões e Boas Práticas de Automação com Playwright (TypeScript)

Este guia define as diretrizes para desenvolvimento de testes end-to-end com Playwright no padrão TestOps QA.

---

## 1. Hierarquia de Seletores (Resiliência)

Ao mapear elementos na interface web/mobile, utilize a seguinte prioridade:

1. **Seletores Semânticos e Acessibilidade (Recomendado):**
   * `page.getByRole('button', { name: 'Confirmar' })`
   * `page.getByLabel('E-mail ou CPF')`
   * `page.getByPlaceholder('Digite sua senha')`
   * `page.getByText('Abastecimento Concluído')`
2. **Seletores Dedicados de Teste:**
   * `page.getByTestId('btn-checkout')`
3. **Evitar:**
   * Seletores baseados em classes CSS mutáveis (`.btn-primary-12xa`).
   * XPaths absolutos acoplados ao DOM (`//div[2]/form/div/button`).

---

## 2. Arquitetura Page Object Model (POM)

* **Encapsulamento:** Locators e fluxos de interação devem pertencer à classe da página (`pages/`).
* **Visibilidade de Locators:** Declare locators como `readonly` no construtor.
* **Retorno de Páginas:** Métodos de navegação podem retornar a nova instância da página resultante.
* **Herança Comum:** Estenda de `BasePage` para compartilhar métodos de espera e componentes globais (Snackbars, Modais e Bottom Sheets).

---

## 3. Asserções Assíncronas (Auto-Waiting)

Sempre utilize asserções web-first com `await expect(...)`:
```typescript
// Correto: aguarda automaticamente até o timeout
await expect(page.getByRole('alert')).toBeVisible({ timeout: 10000 });
await expect(page.getByRole('button', { name: 'Pagar' })).toBeEnabled();

// Evitar: não aguarda estado dinâmico
const isVisible = await page.getByRole('alert').isVisible();
expect(isVisible).toBe(true);
```

---

## 4. Emulação Mobile no Playwright

No `playwright.config.ts`, os projetos móveis emulam resolução, user-agent e toque:
* **iPhone SE:** `devices['iPhone SE']` (Resolução homologada iOS TestOps QA).
* **Android Moto/Pixel:** `devices['Pixel 7']` (Resolução homologada Android TestOps QA).
