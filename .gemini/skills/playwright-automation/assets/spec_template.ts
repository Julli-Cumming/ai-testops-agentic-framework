import { test, expect } from '@playwright/test';

test.describe('[Jornada] - Nome da Funcionalidade @tag', () => {
  test('[TestOps QA] [C] [Jornada - Fluxo] - Descrição do Objetivo', async ({ page }) => {
    await test.step('Dado que o usuário esteja na tela inicial', async () => {
      await page.goto('/');
    });

    await test.step('Quando realizar a ação principal', async () => {
      await page.getByRole('button', { name: 'Avançar' }).click();
    });

    await test.step('Então deve validar o resultado esperado', async () => {
      await expect(page.getByText('Sucesso')).toBeVisible();
    });
  });
});
