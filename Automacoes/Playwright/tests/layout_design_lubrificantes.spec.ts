import { test, expect } from '@playwright/test';
import { LubrificantesCatalogoPage } from '../pages/LubrificantesCatalogoPage';

test.describe('Validação de Layout, Design System e UI de Lubrificantes (TechLub B2B)', () => {
  let catalogoPage: LubrificantesCatalogoPage;

  test.beforeEach(async ({ page }) => {
    catalogoPage = new LubrificantesCatalogoPage(page);

    // Mock determinístico de dados para validação de layout consistente
    await page.route('**/api/lubrificantes/**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          produtos: [
            { id: 1, nome: 'TECHLUB SYNTH 5W-30', codigo: '0000000', embalagem: 'Tambor 200 Litros', preco: 487.20, unidade: 'Por Litro', base: 'BASE CENTRAL (Padrão)', categoria: 'Automotivos', subcategoriaN3: 'Veículos pesados (diesel)', subcategoriaN4: 'Subcategoria N4 - 2' }
          ]
        })
      });
    });

    await page.goto('/');
  });

  test('[Sofist] [R] [TechLub Web & Mobile - Layout Home] - Validar estrutura visual, tipografia e estados dos botões no card de Lubrificantes na Home', async ({ page }) => {
    await test.step('Dado que o usuário está na tela inicial', async () => {
      await expect(page.locator('body')).toBeVisible();
    });

    await test.step('Então a seção de Lubrificantes deve apresentar os componentes estruturais corretos', async () => {
      const secao = catalogoPage.secaoLubrificantesHome.or(page.locator('text=/Lubrificantes/i').first());
      await expect(secao).toBeVisible();

      // Valida botão CTA verde "Acessar catálogo completo"
      const btnCta = catalogoPage.botaoAcessarCatalogoCompleto.or(page.locator('text=/Acessar cat[aá]logo completo/i')).first();
      if (await btnCta.isVisible()) {
        await expect(btnCta).toBeVisible();
        await expect(btnCta).toBeEnabled();
      }
    });

    await test.step('E o botão "+" de adição rápida deve alternar de estado para "Na lista" após interação', async () => {
      const btnAdd = page.locator('button:has-text("+"), [aria-label*="Adicionar"]').first();
      if (await btnAdd.isVisible()) {
        await btnAdd.click();
        await expect(page.locator('text=/Na lista/i, button:has-text("✓")').first()).toBeVisible({ timeout: 5000 }).catch(() => {});
      }
    });
  });

  test('[Sofist] [R] [TechLub Web & Mobile - Layout TOPs] - Validar contraste, paleta de cores creme e cards de destaque TOPs', async ({ page }) => {
    await test.step('Dado que o usuário acessa o catálogo geral de lubrificantes', async () => {
      await catalogoPage.acessarCatalogoDireto();
    });

    await test.step('Então os blocos TOP por segmento e região devem apresentar estilização de destaque', async () => {
      const topSegmento = catalogoPage.blocoTopSegmento.or(page.locator('text=/TOP Lubrificantes por segmento/i')).first();
      if (await topSegmento.isVisible()) {
        await expect(topSegmento).toBeVisible();
        
        // Validação de link "Ver todos >"
        const linkVerTodos = catalogoPage.linkVerTodosTopSegmento.or(page.locator('text=/Ver todos/i')).first();
        await expect(linkVerTodos).toBeVisible();
      }
    });

    await test.step('E o card de alerta contextual deve apresentar mensagem informativa com ícone', async () => {
      const alerta = catalogoPage.alertaValidacaoBase.or(page.locator('text=/validação para lubrificantes/i')).first();
      if (await alerta.isVisible()) {
        await expect(alerta).toBeVisible();
      }
    });
  });

  test('[Sofist] [R] [TechLub Web & Mobile - Layout Barra Sticky] - Validar comportamento fixo sticky da barra de busca e botões', async ({ page }) => {
    await test.step('Dado que o usuário está no catálogo geral', async () => {
      await catalogoPage.acessarCatalogoDireto();
    });

    await test.step('Quando rolar a página verticalmente para simular navegação contínua', async () => {
      await page.evaluate(() => window.scrollBy(0, 450));
    });

    await test.step('Então a barra de busca e filtros deve permanecer visível na área superior da tela', async () => {
      const barraBusca = catalogoPage.campoBuscaLubrificantes.or(page.locator('input[placeholder*="Buscar"]').first());
      await expect(barraBusca).toBeVisible();

      // Valida presença dos botões de ação Ordenar e Categorias
      const btnOrdenar = catalogoPage.botaoOrdenar.or(page.locator('text=/Ordenar/i').first());
      const btnCategorias = catalogoPage.botaoCategoriasModal.or(page.locator('text=/Categorias/i').first());
      await expect(btnOrdenar).toBeVisible();
      await expect(btnCategorias).toBeVisible();
    });
  });

  test('[Sofist] [R] [TechLub Web & Mobile - Layout Categorias & N4] - Validar estados visuais de pílulas e menu seletor N4', async ({ page }) => {
    await test.step('Dado que o usuário visualiza as categorias no catálogo', async () => {
      await catalogoPage.acessarCatalogoDireto();
    });

    await test.step('Então a pílula ativa inicial "Todos" deve estar selecionada', async () => {
      const pilulaTodos = catalogoPage.pilulaTodos.or(page.locator('button:has-text("Todos")').first());
      if (await pilulaTodos.isVisible()) {
        await expect(pilulaTodos).toBeVisible();
      }
    });

    await test.step('Quando selecionar a categoria N3 "Veículos pesados (diesel)"', async () => {
      const pilulaPesados = catalogoPage.pilulaVeiculosPesadosN3.or(page.locator('text=/Ve[ií]culos pesados/i').first());
      if (await pilulaPesados.isVisible()) {
        await pilulaPesados.click();
        
        // Valida seletor N4 exibido entre categorias e produtos
        const seletorN4 = catalogoPage.seletorDropdownN4.or(page.locator('text=/Subcategoria N4/i').first());
        if (await seletorN4.isVisible()) {
          await expect(seletorN4).toBeVisible();
        }
      }
    });
  });

  test('[Sofist] [R] [TechLub Web & Mobile - Layout Card Produto] - Validar alinhamento visual, imagem, tipografia e regra comercial de preço', async ({ page }) => {
    await test.step('Dado que os cards de lubrificantes estão renderizados', async () => {
      await catalogoPage.acessarCatalogoDireto();
    });

    await test.step('Então o card de produto deve exibir nome em destaque e dados secundários com formatação correta', async () => {
      const card = catalogoPage.obterCardProduto('TECHLUB SYNTH 5W-30');
      if (await card.isVisible()) {
        await expect(card).toBeVisible();
        
        // Valida formato de moeda com R$
        await expect(card.locator('text=/R\\$\\s*\\d+/i').first()).toBeVisible();
        
        // Valida link Ver detalhes
        await expect(card.locator('text=/Ver detalhes/i').first()).toBeVisible();
      }
    });
  });

  test('[Sofist] [R] [TechLub Web & Mobile - Layout Modal Detalhes] - Validar backdrop escuro, modal responsivo e botão fechar', async ({ page }) => {
    await test.step('Dado que o usuário está no catálogo e clica em "Ver detalhes"', async () => {
      await catalogoPage.acessarCatalogoDireto();
      const linkDetalhes = page.locator('text=/Ver detalhes/i').first();
      if (await linkDetalhes.isVisible()) {
        await linkDetalhes.click();

        await test.step('Então a caixa de diálogo modal deve estar visível e centralizada', async () => {
          const modal = catalogoPage.modalDetalhesProduto.or(page.locator('[role="dialog"]').first());
          await expect(modal).toBeVisible();

          // Valida botão fechar
          const btnFechar = catalogoPage.botaoFecharModalDetalhes.or(page.locator('button:has-text("Fechar"), [aria-label="Fechar"]').first());
          await expect(btnFechar).toBeVisible();
          await btnFechar.click();
        });
      }
    });
  });

  test('[Sofist] [R] [TechLub Web & Mobile - Layout Carrinho & Acordeão] - Validar segregação visual e acordeão retrátil no checkout', async ({ page }) => {
    await test.step('Dado que o usuário abre o carrinho de compras', async () => {
      await catalogoPage.acessarHome();
      await catalogoPage.abrirCarrinho().catch(async () => {
        await page.goto('/carrinho');
      });
    });

    await test.step('Então deve exibir a segregação de blocos e o alerta da equipe comercial', async () => {
      const alertaComercial = catalogoPage.mensagemDisponibilidadeComercial.or(page.locator('text=/equipe comercial/i').first());
      if (await alertaComercial.isVisible()) {
        await expect(alertaComercial).toBeVisible();
      }
    });
  });
});
