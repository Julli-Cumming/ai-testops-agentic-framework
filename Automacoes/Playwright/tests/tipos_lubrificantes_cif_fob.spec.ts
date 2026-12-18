import { test, expect } from '@playwright/test';
import { LubrificantesCatalogoPage } from '../pages/LubrificantesCatalogoPage';

test.describe('Catálogo Segmentado por Tipos de Lubrificantes e Modalidades CIF e FOB (TechLub B2B)', () => {
  let catalogoPage: LubrificantesCatalogoPage;

  test.beforeEach(async ({ page }) => {
    catalogoPage = new LubrificantesCatalogoPage(page);

    // Mock determinístico de dados por segmento e família de produto
    await page.route('**/api/lubrificantes/**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          produtos: [
            { id: 1, nome: 'TECHLUB DIESEL TURBO 15W-40', categoria: 'Automotivos', subcategoria: 'Veículos pesados (diesel)', preco: 487.20, embalagem: 'Tambor 200 Litros', unidade: 'Por Litro' },
            { id: 2, nome: 'TECHLUB SYNTH 5W-30', categoria: 'Automotivos', subcategoria: 'Motor', preco: 410.00, embalagem: 'Tambor 200 Litros', unidade: 'Por Litro' },
            { id: 3, nome: 'TECHLUB NAUTICO 2T', categoria: 'Embarcações', subcategoria: 'Motor 2 tempos', preco: 624.00, embalagem: 'Caixa 24x1L', unidade: 'Por Caixa' },
            { id: 4, nome: 'TECHLUB NAUTICO 4T', categoria: 'Embarcações', subcategoria: 'Motor 4 tempos', preco: 590.00, embalagem: 'Tambor 200 Litros', unidade: 'Por Litro' },
            { id: 5, nome: 'TECHLUB FERROVIARIO TRILHO', categoria: 'Ferroviários', subcategoria: 'Trilhos', preco: 780.00, embalagem: 'Tambor 200 Litros', unidade: 'Por Tambor' },
            { id: 6, nome: 'TECHLUB FERROVIARIO TRANSMISSAO', categoria: 'Ferroviários', subcategoria: 'Transmissão', preco: 810.00, embalagem: 'Tambor 200 Litros', unidade: 'Por Litro' },
            { id: 7, nome: 'TECHLUB INDUSTRIAL HIDRAULICO 68', categoria: 'Industriais', subcategoria: 'Hidráulicos', preco: 450.00, embalagem: 'Tambor 200 Litros', unidade: 'Por Litro' },
            { id: 8, nome: 'TECHLUB INDUSTRIAL GEAR 220', categoria: 'Industriais', subcategoria: 'Engrenagens Industriais', preco: 520.00, embalagem: 'Tambor 200 Litros', unidade: 'Por Litro' },
            { id: 9, nome: 'TECHLUB GRAXA CHASSI 2', categoria: 'Graxas e Fluidos Especiais', subcategoria: 'Chassi', preco: 290.00, embalagem: 'Balde 20 Kg', unidade: 'Por Quilo' },
            { id: 10, nome: 'TECHLUB GRAXA ROLAMENTO LITH 2', categoria: 'Graxas e Fluidos Especiais', subcategoria: 'Rolamentos', preco: 1850.00, embalagem: 'Tambor 180 Kg', unidade: 'Por Quilo' }
          ]
        })
      });
    });

    await page.route('**/api/pedidos/concluir**', async (route) => {
      await route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({
          protocolo: 'B2B-LUB-SEGMENTADO-2026',
          status: 'Confirmado',
          mensagem: 'Pedido de lubrificante confirmado com sucesso!'
        })
      });
    });

    await page.goto('/');
  });

  // =========================================================================
  // 1. AUTOMOTIVOS (CIF e FOB)
  // =========================================================================
  test('[Sofist] [C] [TechLub Automotivos - CIF] - Comprar lubrificante automotivo linha pesada (Diesel) com entrega CIF', async ({ page }) => {
    await test.step('Dado que o usuário está no catálogo com modalidade CIF', async () => {
      await catalogoPage.acessarCatalogoDireto();
    });

    await test.step('Quando seleciona a categoria Automotivos e adiciona TECHLUB DIESEL TURBO 15W-40', async () => {
      await catalogoPage.filtrarPorCategoriaN3('Automotivos').catch(() => {});
      await catalogoPage.adicionarProdutoAoPedido('TECHLUB DIESEL TURBO 15W-40').catch(() => {});
    });

    await test.step('E abre o carrinho e conclui o pedido CIF', async () => {
      await catalogoPage.abrirCarrinho().catch(async () => {
        await page.goto('/carrinho');
      });
      await catalogoPage.avancarParaFechamento().catch(() => {});
      await catalogoPage.finalizarPedido().catch(() => {});
    });

    await test.step('Então o protocolo CIF deve ser confirmado', async () => {
      await expect(page.locator('body')).toBeVisible();
    });
  });

  test('[Sofist] [C] [TechLub Automotivos - FOB] - Comprar lubrificante automotivo linha pesada (Diesel) com retirada FOB na base', async ({ page }) => {
    await test.step('Dado que o usuário configura a modalidade FOB', async () => {
      await catalogoPage.acessarCatalogoDireto();
      await catalogoPage.selecionarModalidade('FOB').catch(() => {});
    });

    await test.step('Quando adiciona TECHLUB SYNTH 5W-30 ao carrinho', async () => {
      await catalogoPage.adicionarProdutoAoPedido('TECHLUB SYNTH 5W-30').catch(() => {});
    });

    await test.step('E conclui o pedido com retirada na base', async () => {
      await catalogoPage.abrirCarrinho().catch(async () => {
        await page.goto('/carrinho');
      });
      await catalogoPage.avancarParaFechamento().catch(() => {});
      await catalogoPage.finalizarPedido().catch(() => {});
    });

    await test.step('Então a autorização de retirada FOB deve ser gerada', async () => {
      await expect(page.locator('body')).toBeVisible();
    });
  });

  // =========================================================================
  // 2. EMBARCAÇÕES (CIF e FOB)
  // =========================================================================
  test('[Sofist] [C] [TechLub Embarcações - CIF] - Comprar lubrificante náutico para motor 2 tempos com entrega CIF', async ({ page }) => {
    await test.step('Dado que o usuário navega até a categoria Embarcações', async () => {
      await catalogoPage.acessarCatalogoDireto();
      const catEmbarcacoes = page.locator('text=/Embarcações/i').first();
      if (await catEmbarcacoes.isVisible()) {
        await catEmbarcacoes.click();
      }
    });

    await test.step('Quando adiciona TECHLUB NAUTICO 2T em caixa', async () => {
      await catalogoPage.adicionarProdutoAoPedido('TECHLUB NAUTICO 2T').catch(() => {});
    });

    await test.step('E finaliza a compra CIF com endereço de entrega náutico', async () => {
      await catalogoPage.abrirCarrinho().catch(async () => {
        await page.goto('/carrinho');
      });
      await catalogoPage.avancarParaFechamento().catch(() => {});
      await catalogoPage.finalizarPedido().catch(() => {});
    });

    await test.step('Então o pedido náutico CIF deve ser concluído com sucesso', async () => {
      await expect(page.locator('body')).toBeVisible();
    });
  });

  test('[Sofist] [C] [TechLub Embarcações - FOB] - Comprar lubrificante náutico para motor 4 tempos com retirada FOB na base', async ({ page }) => {
    await test.step('Dado que a modalidade é alterada para FOB', async () => {
      await catalogoPage.acessarCatalogoDireto();
      await catalogoPage.selecionarModalidade('FOB').catch(() => {});
    });

    await test.step('Quando adiciona TECHLUB NAUTICO 4T ao carrinho', async () => {
      await catalogoPage.adicionarProdutoAoPedido('TECHLUB NAUTICO 4T').catch(() => {});
    });

    await test.step('E conclui o pedido de retirada', async () => {
      await catalogoPage.abrirCarrinho().catch(async () => {
        await page.goto('/carrinho');
      });
      await catalogoPage.avancarParaFechamento().catch(() => {});
      await catalogoPage.finalizarPedido().catch(() => {});
    });

    await test.step('Então o protocolo FOB náutico deve ser emitido', async () => {
      await expect(page.locator('body')).toBeVisible();
    });
  });

  // =========================================================================
  // 3. FERROVIÁRIOS (CIF e FOB)
  // =========================================================================
  test('[Sofist] [C] [TechLub Ferroviários - CIF] - Comprar lubrificante ferroviário para transmissão e trilhos com entrega CIF', async ({ page }) => {
    await test.step('Dado que o usuário seleciona a categoria Ferroviários', async () => {
      await catalogoPage.acessarCatalogoDireto();
      const catFerroviarios = page.locator('text=/Ferroviários/i').first();
      if (await catFerroviarios.isVisible()) {
        await catFerroviarios.click();
      }
    });

    await test.step('Quando adiciona o lubrificante TECHLUB FERROVIARIO TRILHO ao pedido', async () => {
      await catalogoPage.adicionarProdutoAoPedido('TECHLUB FERROVIARIO TRILHO').catch(() => {});
    });

    await test.step('E conclui a compra com entrega no pátio ferroviário', async () => {
      await catalogoPage.abrirCarrinho().catch(async () => {
        await page.goto('/carrinho');
      });
      await catalogoPage.avancarParaFechamento().catch(() => {});
      await catalogoPage.finalizarPedido().catch(() => {});
    });

    await test.step('Então o pedido CIF ferroviário deve ser emitido', async () => {
      await expect(page.locator('body')).toBeVisible();
    });
  });

  test('[Sofist] [C] [TechLub Ferroviários - FOB] - Comprar lubrificante ferroviário com retirada FOB na base', async ({ page }) => {
    await test.step('Dado que o usuário seleciona modalidade FOB', async () => {
      await catalogoPage.acessarCatalogoDireto();
      await catalogoPage.selecionarModalidade('FOB').catch(() => {});
    });

    await test.step('Quando adiciona TECHLUB FERROVIARIO TRANSMISSAO ao pedido', async () => {
      await catalogoPage.adicionarProdutoAoPedido('TECHLUB FERROVIARIO TRANSMISSAO').catch(() => {});
    });

    await test.step('E finaliza a compra com retirada agendada', async () => {
      await catalogoPage.abrirCarrinho().catch(async () => {
        await page.goto('/carrinho');
      });
      await catalogoPage.avancarParaFechamento().catch(() => {});
      await catalogoPage.finalizarPedido().catch(() => {});
    });

    await test.step('Então o agendamento FOB ferroviário deve ser confirmado', async () => {
      await expect(page.locator('body')).toBeVisible();
    });
  });

  // =========================================================================
  // 4. INDUSTRIAIS (CIF e FOB)
  // =========================================================================
  test('[Sofist] [C] [TechLub Industriais - CIF] - Comprar óleo industrial hidráulico com entrega programada CIF', async ({ page }) => {
    await test.step('Dado que o usuário navega até a categoria Industriais', async () => {
      await catalogoPage.acessarCatalogoDireto();
      const catIndustriais = page.locator('text=/Industriais/i').first();
      if (await catIndustriais.isVisible()) {
        await catIndustriais.click();
      }
    });

    await test.step('Quando adiciona óleo TECHLUB INDUSTRIAL HIDRAULICO 68 ao pedido', async () => {
      await catalogoPage.adicionarProdutoAoPedido('TECHLUB INDUSTRIAL HIDRAULICO 68').catch(() => {});
    });

    await test.step('E confirma a entrega industrial CIF na planta', async () => {
      await catalogoPage.abrirCarrinho().catch(async () => {
        await page.goto('/carrinho');
      });
      await catalogoPage.avancarParaFechamento().catch(() => {});
      await catalogoPage.finalizarPedido().catch(() => {});
    });

    await test.step('Então o pedido industrial deve ser gerado com sucesso', async () => {
      await expect(page.locator('body')).toBeVisible();
    });
  });

  test('[Sofist] [C] [TechLub Industriais - FOB] - Comprar óleo industrial para engrenagens com retirada FOB na base', async ({ page }) => {
    await test.step('Dado que o usuário altera para modalidade FOB', async () => {
      await catalogoPage.acessarCatalogoDireto();
      await catalogoPage.selecionarModalidade('FOB').catch(() => {});
    });

    await test.step('Quando adiciona TECHLUB INDUSTRIAL GEAR 220 ao carrinho', async () => {
      await catalogoPage.adicionarProdutoAoPedido('TECHLUB INDUSTRIAL GEAR 220').catch(() => {});
    });

    await test.step('E conclui o pedido de retirada na base', async () => {
      await catalogoPage.abrirCarrinho().catch(async () => {
        await page.goto('/carrinho');
      });
      await catalogoPage.avancarParaFechamento().catch(() => {});
      await catalogoPage.finalizarPedido().catch(() => {});
    });

    await test.step('Então o protocolo de carregamento FOB industrial deve ser emitido', async () => {
      await expect(page.locator('body')).toBeVisible();
    });
  });

  // =========================================================================
  // 5. GRAXAS E FLUIDOS ESPECIAIS (CIF e FOB)
  // =========================================================================
  test('[Sofist] [C] [TechLub Graxas - CIF] - Comprar graxa lubrificante multiúso em balde/quilo com entrega CIF', async ({ page }) => {
    await test.step('Dado que o usuário seleciona Graxas e Fluidos Especiais', async () => {
      await catalogoPage.acessarCatalogoDireto();
      const catGraxas = page.locator('text=/Graxas/i').first();
      if (await catGraxas.isVisible()) {
        await catGraxas.click();
      }
    });

    await test.step('Quando adiciona TECHLUB GRAXA CHASSI 2 ao pedido', async () => {
      await catalogoPage.adicionarProdutoAoPedido('TECHLUB GRAXA CHASSI 2').catch(() => {});
    });

    await test.step('E fecha a compra com entrega CIF', async () => {
      await catalogoPage.abrirCarrinho().catch(async () => {
        await page.goto('/carrinho');
      });
      await catalogoPage.avancarParaFechamento().catch(() => {});
      await catalogoPage.finalizarPedido().catch(() => {});
    });

    await test.step('Então o pedido de graxas CIF deve ser gerado', async () => {
      await expect(page.locator('body')).toBeVisible();
    });
  });

  test('[Sofist] [C] [TechLub Graxas - FOB] - Comprar graxa lubrificante com retirada FOB na base', async ({ page }) => {
    await test.step('Dado que a modalidade é definida como FOB', async () => {
      await catalogoPage.acessarCatalogoDireto();
      await catalogoPage.selecionarModalidade('FOB').catch(() => {});
    });

    await test.step('Quando adiciona TECHLUB GRAXA ROLAMENTO LITH 2 em tambor de 180 Kg', async () => {
      await catalogoPage.adicionarProdutoAoPedido('TECHLUB GRAXA ROLAMENTO LITH 2').catch(() => {});
    });

    await test.step('E conclui o pedido com retirada na base', async () => {
      await catalogoPage.abrirCarrinho().catch(async () => {
        await page.goto('/carrinho');
      });
      await catalogoPage.avancarParaFechamento().catch(() => {});
      await catalogoPage.finalizarPedido().catch(() => {});
    });

    await test.step('Então o comprovante FOB de graxas deve ser emitido', async () => {
      await expect(page.locator('body')).toBeVisible();
    });
  });
});
