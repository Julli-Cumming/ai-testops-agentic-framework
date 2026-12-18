# Guia de Mapeamento: Gherkin / BDD para Playwright (TypeScript)

Este documento padroniza a conversão de passos BDD em código de teste Playwright com `test.step`.

---

## Estrutura Padrão de Tradução

| Passo BDD (Gherkin) | Implementação no Playwright |
| :--- | :--- |
| **Dado que o usuário esteja na tela X** | `await test.step('Dado que...', async () => { await pageObject.navigateTo(); });` |
| **Quando realizar um tap no botão Y** | `await test.step('Quando...', async () => { await pageObject.botaoY.click(); });` |
| **E preencher o campo Z com o valor W** | `await test.step('E preencher...', async () => { await pageObject.campoZ.fill(W); });` |
| **Então deve visualizar a mensagem S** | `await test.step('Então...', async () => { await expect(pageObject.mensagemS).toBeVisible(); });` |
| **E o saldo deve ser atualizado para V** | `await test.step('E o saldo...', async () => { await expect(pageObject.saldo).toHaveText(V); });` |

---

## Exemplo Completo

```typescript
import { test, expect } from '@playwright/test';
import { CheckoutPage } from '../pages/CheckoutPage';

test('[TestOps QA] [C] [BR Mania - Pix] - Validar aplicação de cupom percentual', async ({ page }) => {
  const checkoutPage = new CheckoutPage(page);

  await test.step('Dado que o usuário esteja na tela de checkout com produtos adicionados', async () => {
    await checkoutPage.navigateTo('/checkout');
    await expect(checkoutPage.resumoPedido).toBeVisible();
  });

  await test.step('Quando inserir o cupom "PROMO10" e aplicar', async () => {
    await checkoutPage.aplicarCupom('PROMO10');
  });

  await test.step('E selecionar o pagamento via Pix', async () => {
    await checkoutPage.selecionarPix();
  });

  await test.step('Então deve exibir o desconto de 10% aplicado no valor total', async () => {
    await expect(checkoutPage.valorDesconto).toContainText('10%');
    await expect(checkoutPage.btnGerarPix).toBeEnabled();
  });
});
```
