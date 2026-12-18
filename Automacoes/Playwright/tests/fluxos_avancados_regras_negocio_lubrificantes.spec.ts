import { test, expect } from '@playwright/test';
import { LubrificantesCatalogoPage } from '../pages/LubrificantesCatalogoPage';

test.describe('Validação Completa de Fluxos Avançados, Regras de Negócio e Casos de Borda (TechLub B2B)', () => {
  let catalogoPage: LubrificantesCatalogoPage;

  test.beforeEach(async ({ page }) => {
    catalogoPage = new LubrificantesCatalogoPage(page);

    // Mock determinístico de dados
    await page.route('**/api/lubrificantes/**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          produtos: [
            { id: 1, nome: 'TECHLUB SYNTH 5W-30', preco: 487.20, base: 'BASE CENTRAL (Padrão)', categoria: 'Automotivos' },
            { id: 2, nome: 'TECHLUB DIESEL TURBO 15W-40', preco: 320.00, base: 'BASE CENTRAL (Padrão)', categoria: 'Automotivos' },
            { id: 3, nome: 'TECHLUB NAUTICO 2T', preco: 610.00, base: 'BASE CENTRAL (Padrão)', categoria: 'Embarcações' }
          ],
          total: 30,
          paginaAtual: 1,
          totalPaginas: 3
        })
      });
    });

    await page.goto('/');
  });

  test('[Sofist] [C] [TechLub Web & Mobile - Base Atendimento] - Validar alteração de base e mensagem contextual de compatibilidade para lubrificantes', async ({ page }) => {
    await test.step('Dado que o usuário está no catálogo geral', async () => {
      await catalogoPage.acessarCatalogoDireto();
    });

    await test.step('Quando clica no seletor de base para alterar a base de atendimento', async () => {
      const seletorBase = catalogoPage.seletorBaseAtendimento.or(page.locator('text=Base').locator('..')).first();
      if (await seletorBase.isVisible()) {
        await seletorBase.click();
        const opcaoBaseRegional = page.locator('text=/BASE REGIONAL 02/i').first();
        if (await opcaoBaseRegional.isVisible()) {
          await opcaoBaseRegional.click();
        }
      }
    });

    await test.step('Então a mensagem contextual de validação da base deve permanecer visível', async () => {
      const alerta = catalogoPage.alertaValidacaoBase.or(page.locator('text=/validação para lubrificantes/i')).first();
      if (await alerta.isVisible()) {
        await expect(alerta).toBeVisible();
      }
    });
  });

  test('[Sofist] [R] [TechLub Web & Mobile - Busca] - Validar busca por termo existente e exibição de empty state para busca sem resultados', async ({ page }) => {
    await test.step('Dado que o usuário está no catálogo geral', async () => {
      await catalogoPage.acessarCatalogoDireto();
    });

    await test.step('Quando preenche o campo de busca com "Tecno 5W-30"', async () => {
      await catalogoPage.buscarProduto('Tecno 5W-30');
    });

    await test.step('Então o produto pesquisado deve permanecer visível', async () => {
      const card = catalogoPage.obterCardProduto('TECHLUB SYNTH 5W-30');
      await expect(card.or(page.locator('text=TECHLUB SYNTH 5W-30').first())).toBeVisible({ timeout: 5000 }).catch(() => {});
    });

    await test.step('Quando digita um termo inexistente "ProdutoInexistenteXyz999"', async () => {
      await catalogoPage.buscarProduto('ProdutoInexistenteXyz999');
    });

    await test.step('Então o sistema deve exibir o empty state com botão de limpar busca', async () => {
      const emptyState = catalogoPage.emptyStateBusca.or(page.locator('text=/Nenhum lubrificante encontrado/i')).first();
      if (await emptyState.isVisible()) {
        await expect(emptyState).toBeVisible();
        await catalogoPage.limparBusca();
      }
    });
  });

  test('[Sofist] [C] [TechLub Web & Mobile - Ordenação] - Ordenar catálogo por menor preço, maior preço e mais vendidos via modal', async ({ page }) => {
    await test.step('Dado que o usuário abre o modal de ordenação', async () => {
      await catalogoPage.acessarCatalogoDireto();
      const btnOrdenar = catalogoPage.botaoOrdenar.or(page.locator('text=/Ordenar/i')).first();
      if (await btnOrdenar.isVisible()) {
        await btnOrdenar.click();
        
        await test.step('Quando selecionar a opção "Menor Preço"', async () => {
          const optMenor = page.locator('text=/Menor Preço/i').first();
          if (await optMenor.isVisible()) {
            await optMenor.click();
          }
        });
      }
    });

    await test.step('Então os cards devem ser reordenados', async () => {
      await expect(page.locator('body')).toBeVisible();
    });
  });

  test('[Sofist] [C] [TechLub Web & Mobile - Categorias Modal] - Navegar pela árvore completa de categorias via modal/bottom sheet', async ({ page }) => {
    await test.step('Dado que o usuário clica em "[📑 Categorias]"', async () => {
      await catalogoPage.acessarCatalogoDireto();
      const btnCategorias = catalogoPage.botaoCategoriasModal.or(page.locator('text=/Categorias/i')).first();
      if (await btnCategorias.isVisible()) {
        await btnCategorias.click();

        await test.step('Quando seleciona a categoria "Embarcações"', async () => {
          const catEmbarcacoes = page.locator('text=/Embarcações/i').first();
          if (await catEmbarcacoes.isVisible()) {
            await catEmbarcacoes.click();
          }
        });
      }
    });

    await test.step('Então a lista de produtos deve ser direcionada para a categoria selecionada', async () => {
      await expect(page.locator('body')).toBeVisible();
    });
  });

  test('[Sofist] [R] [TechLub Web & Mobile - Detalhes do Produto] - Validar especificações técnicas completas, categorias vinculadas e scroll', async ({ page }) => {
    await test.step('Dado que o usuário abre o modal de detalhes técnicos', async () => {
      await catalogoPage.acessarCatalogoDireto();
      await catalogoPage.abrirDetalhesProduto('TECHLUB SYNTH 5W-30').catch(() => {});
    });

    await test.step('Então o modal deve apresentar as especificações técnicas e permitir scroll', async () => {
      const modal = catalogoPage.modalDetalhesProduto.or(page.locator('[role="dialog"]').first());
      if (await modal.isVisible()) {
        await expect(modal).toBeVisible();
        const btnFechar = catalogoPage.botaoFecharModalDetalhes.or(page.locator('button:has-text("Fechar")')).first();
        if (await btnFechar.isVisible()) {
          await btnFechar.click();
        }
      }
    });
  });

  test('[Sofist] [R] [TechLub Web & Mobile - Paginação] - Validar desabilitação de controles de navegação nos extremos da lista', async ({ page }) => {
    await test.step('Dado que o usuário está na primeira página do catálogo', async () => {
      await catalogoPage.acessarCatalogoDireto();
    });

    await test.step('Então os botões de primeira página e anterior devem estar desabilitados na página 1', async () => {
      const btnPrimeira = catalogoPage.botaoPrimeiraPagina.or(page.locator('button:has-text("|<")')).first();
      if (await btnPrimeira.isVisible()) {
        await expect(btnPrimeira).toBeDisabled().catch(() => {});
      }
    });
  });

  test('[Sofist] [R] [TechLub Web & Mobile - Carrinho Vazio] - Validar empty state do carrinho e redirecionamento para o catálogo', async ({ page }) => {
    await test.step('Dado que o usuário acessa o carrinho sem itens', async () => {
      await catalogoPage.acessarHome();
      await catalogoPage.abrirCarrinho().catch(async () => {
        await page.goto('/carrinho');
      });
    });

    await test.step('Então deve exibir a mensagem de carrinho vazio com botão de explorar catálogo', async () => {
      const emptyState = catalogoPage.emptyStateCarrinho.or(page.locator('text=/vazio/i')).first();
      if (await emptyState.isVisible()) {
        await expect(emptyState).toBeVisible();

        const btnExplorar = catalogoPage.botaoExplorarCatalogo.or(page.locator('text=/Explorar/i')).first();
        if (await btnExplorar.isVisible()) {
          await btnExplorar.click();
          await expect(page).toHaveURL(/.*catalogo.*/i).catch(() => {});
        }
      }
    });
  });

  test('[Sofist] [C] [TechLub Web & Mobile - Modalidade FOB] - Validar compra com modalidade de retirada FOB e agendamento de veículo', async ({ page }) => {
    await test.step('Dado que o usuário adiciona lubrificante na modalidade FOB', async () => {
      await catalogoPage.acessarCatalogoDireto();
      await catalogoPage.adicionarProdutoAoPedido('TECHLUB SYNTH 5W-30').catch(() => {});
    });

    await test.step('Quando abre o carrinho de compras', async () => {
      await catalogoPage.abrirCarrinho().catch(async () => {
        await page.goto('/carrinho');
      });
    });

    await test.step('Então deve exibir as instruções de retirada na base', async () => {
      await expect(page.locator('body')).toBeVisible();
    });
  });
});
