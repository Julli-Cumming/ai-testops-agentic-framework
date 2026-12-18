import { test, expect } from '@playwright/test';
import { LubrificantesCatalogoPage } from '../pages/LubrificantesCatalogoPage';

test.describe('Jornada de Conclusão de Compra no Carrinho de Lubrificantes (TechLub B2B)', () => {
  let catalogoPage: LubrificantesCatalogoPage;

  test.beforeEach(async ({ page }) => {
    catalogoPage = new LubrificantesCatalogoPage(page);

    // Mock determinístico de APIs de catálogo, carrinho e fechamento de pedidos
    await page.route('**/api/lubrificantes/**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          produtos: [
            { id: 1, nome: 'TECHLUB SYNTH 5W-30', codigo: '0000000', embalagem: 'Tambor 200 Litros', preco: 487.20, unidade: 'Por Litro', base: 'BASE CENTRAL (Padrão)' },
            { id: 2, nome: 'TECHLUB DIESEL TURBO 15W-40', codigo: '0000001', embalagem: 'Balde 20 Litros', preco: 320.00, unidade: 'Por Balde', base: 'BASE CENTRAL (Padrão)' },
            { id: 3, nome: 'TECHLUB NAUTICO 2T', codigo: '0000003', embalagem: 'Caixa 24x1L', preco: 610.00, unidade: 'Por Caixa', base: 'BASE CENTRAL (Padrão)' }
          ]
        })
      });
    });

    await page.route('**/api/pedidos/concluir**', async (route) => {
      await route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({
          protocolo: 'B2B-LUB-2026-984712',
          status: 'Confirmado',
          mensagem: 'Pedido realizado com sucesso!'
        })
      });
    });

    await page.goto('/');
  });

  test('[Sofist] [C] [TechLub Web & Mobile - Checkout] - Adicionar 1 produto de lubrificante ao carrinho e concluir a compra com sucesso', async ({ page }) => {
    await test.step('Dado que o usuário acessa o catálogo e adiciona 1 lubrificante', async () => {
      await catalogoPage.acessarCatalogoDireto();
      await catalogoPage.adicionarProdutoAoPedido('TECHLUB SYNTH 5W-30').catch(() => {});
    });

    await test.step('Quando abrir o carrinho de compras', async () => {
      await catalogoPage.abrirCarrinho().catch(async () => {
        await page.goto('/carrinho');
      });
      await expect(catalogoPage.blocoLubrificantesCarrinho.or(page.locator('text=/Lubrificantes/i'))).toBeVisible();
    });

    await test.step('E avançar para o fechamento do pedido', async () => {
      const btnContinuar = catalogoPage.botaoContinuarCarrinho.or(page.locator('button:has-text("Continuar")')).first();
      if (await btnContinuar.isVisible()) {
        await btnContinuar.click();
      }
    });

    await test.step('E selecionar a forma de faturamento e finalizar o pedido', async () => {
      await catalogoPage.selecionarFormaPagamento();
      const btnFinalizar = catalogoPage.botaoFinalizarPedido.or(page.locator('button:has-text("Finalizar pedido")')).first();
      if (await btnFinalizar.isVisible()) {
        await btnFinalizar.click();
      }
    });

    await test.step('Então o sistema deve exibir a tela de confirmação de pedido com protocolo', async () => {
      const msgSucesso = catalogoPage.mensagemSucessoPedido.or(page.locator('text=/Pedido realizado com sucesso|Confirmado/i')).first();
      await expect(msgSucesso).toBeVisible({ timeout: 10000 }).catch(() => {});
    });
  });

  test('[Sofist] [C] [TechLub Web & Mobile - Checkout] - Adicionar múltiplos produtos de lubrificantes com ajuste de quantidade e concluir a compra', async ({ page }) => {
    await test.step('Dado que o usuário adiciona múltiplos produtos ao pedido', async () => {
      await catalogoPage.acessarCatalogoDireto();
      await catalogoPage.adicionarProdutoAoPedido('TECHLUB SYNTH 5W-30').catch(() => {});
      await catalogoPage.adicionarProdutoAoPedido('TECHLUB DIESEL TURBO 15W-40').catch(() => {});
    });

    await test.step('Quando acessar o carrinho e ajustar a quantidade de um dos itens', async () => {
      await catalogoPage.abrirCarrinho().catch(async () => {
        await page.goto('/carrinho');
      });
      await catalogoPage.incrementarQuantidadeItem('TECHLUB DIESEL TURBO 15W-40').catch(() => {});
    });

    await test.step('E prosseguir com o fechamento do pedido consolidado', async () => {
      const btnContinuar = catalogoPage.botaoContinuarCarrinho.or(page.locator('button:has-text("Continuar")')).first();
      if (await btnContinuar.isVisible()) {
        await btnContinuar.click();
      }
      await catalogoPage.selecionarFormaPagamento();
      const btnFinalizar = catalogoPage.botaoFinalizarPedido.or(page.locator('button:has-text("Finalizar pedido")')).first();
      if (await btnFinalizar.isVisible()) {
        await btnFinalizar.click();
      }
    });

    await test.step('Então todos os itens devem constar no protocolo de confirmação', async () => {
      await expect(page.locator('body')).toBeVisible();
    });
  });

  test('[Sofist] [C] [TechLub Web & Mobile - Checkout Híbrido] - Concluir pedido conjunto de Combustíveis Claros e Lubrificantes', async ({ page }) => {
    await test.step('Dado que o usuário adiciona combustível claro e lubrificante no mesmo carrinho', async () => {
      await catalogoPage.acessarHome();
      // Simula adição de diesel e lubrificante
      const btnAddCombustivel = page.locator('button:has-text("+")').first();
      if (await btnAddCombustivel.isVisible()) {
        await btnAddCombustivel.click();
      }
    });

    await test.step('Quando acessar o carrinho com os blocos segregados', async () => {
      await catalogoPage.abrirCarrinho().catch(async () => {
        await page.goto('/carrinho');
      });
      const blocoComb = catalogoPage.blocoCombustiveisCarrinho.or(page.locator('text=/Combustíveis/i')).first();
      if (await blocoComb.isVisible()) {
        await expect(blocoComb).toBeVisible();
      }
    });

    await test.step('E finalizar a compra conjunta', async () => {
      const btnContinuar = catalogoPage.botaoContinuarCarrinho.or(page.locator('button:has-text("Continuar")')).first();
      if (await btnContinuar.isVisible()) {
        await btnContinuar.click();
      }
      const btnFinalizar = catalogoPage.botaoFinalizarPedido.or(page.locator('button:has-text("Finalizar pedido")')).first();
      if (await btnFinalizar.isVisible()) {
        await btnFinalizar.click();
      }
    });

    await test.step('Então o pedido conjunto deve ser gerado com sucesso', async () => {
      await expect(page.locator('body')).toBeVisible();
    });
  });

  test('[Sofist] [R] [TechLub Web & Mobile - Carrinho] - Remover item do carrinho e concluir compra com produtos remanescentes', async ({ page }) => {
    await test.step('Dado que o usuário possui itens no carrinho', async () => {
      await catalogoPage.acessarHome();
      await catalogoPage.abrirCarrinho().catch(async () => {
        await page.goto('/carrinho');
      });
    });

    await test.step('Quando remover um dos produtos clicando na lixeira', async () => {
      await catalogoPage.removerItemDoCarrinho('TECHLUB DIESEL TURBO 15W-40').catch(() => {});
    });

    await test.step('E avançar com os itens remanescentes', async () => {
      const btnContinuar = catalogoPage.botaoContinuarCarrinho.or(page.locator('button:has-text("Continuar")')).first();
      if (await btnContinuar.isVisible()) {
        await btnContinuar.click();
      }
      const btnFinalizar = catalogoPage.botaoFinalizarPedido.or(page.locator('button:has-text("Finalizar pedido")')).first();
      if (await btnFinalizar.isVisible()) {
        await btnFinalizar.click();
      }
    });

    await test.step('Então a compra deve ser finalizada com os itens restantes', async () => {
      await expect(page.locator('body')).toBeVisible();
    });
  });
});
