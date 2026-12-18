import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LubrificantesCatalogoPage extends BasePage {
  // =========================================================================
  // 1. HEADER E CONTEXTO DE PEDIDO
  // =========================================================================
  readonly infoPostoHeader: Locator;
  readonly botaoTrocaPosto: Locator;
  readonly iconeCarrinho: Locator;
  readonly badgeQtdCarrinho: Locator;
  readonly iconeNotificacoes: Locator;
  readonly cardContextoPedido: Locator;
  readonly labelRecebedor: Locator;
  readonly labelModalidadeEntrega: Locator;
  readonly labelBaseAtendimento: Locator;
  readonly seletorBaseAtendimento: Locator;
  readonly alertaValidacaoBase: Locator;
  readonly opcaoModalidadeCif: Locator;
  readonly opcaoModalidadeFob: Locator;

  // =========================================================================
  // 2. CARD DE ATALHO RÁPIDO (HOME / PREÇOS DO DIA)
  // =========================================================================
  readonly secaoLubrificantesHome: Locator;
  readonly botaoAcessarCatalogoCompleto: Locator;
  readonly cardsAtalhoHome: Locator;

  // =========================================================================
  // 3. BLOCOS DE DESTAQUE (TOPS)
  // =========================================================================
  readonly blocoTopSegmento: Locator;
  readonly blocoTopRegiao: Locator;
  readonly linkVerTodosTopSegmento: Locator;
  readonly linkVerTodosTopRegiao: Locator;
  readonly containerTopDetalhes: Locator;

  // =========================================================================
  // 4. BUSCA, FILTROS E NAVEGAÇÃO STICKY
  // =========================================================================
  readonly barraNavegacaoFixa: Locator;
  readonly campoBuscaLubrificantes: Locator;
  readonly botaoOrdenar: Locator;
  readonly botaoCategoriasModal: Locator;
  readonly modalOrdenacao: Locator;
  readonly modalCategoriasArvore: Locator;
  readonly emptyStateBusca: Locator;
  readonly botaoLimparBusca: Locator;

  // =========================================================================
  // 5. MENU DE CATEGORIAS E SUB-REFINAMENTO NÍVEL N4
  // =========================================================================
  readonly menuCategoriasHorizontal: Locator;
  readonly secaoAutomotivos: Locator;
  readonly pilulaTodos: Locator;
  readonly pilulaMotor: Locator;
  readonly pilulaTransmissao: Locator;
  readonly pilulaVeiculosPesadosN3: Locator;
  readonly containerRefinamentoN4: Locator;
  readonly seletorDropdownN4: Locator;
  readonly opcaoN4Subcategoria1: Locator;
  readonly opcaoN4Subcategoria2: Locator;

  // Categorias Complementares
  readonly secaoEmbarcacoes: Locator;
  readonly secaoFerroviarios: Locator;
  readonly secaoIndustriais: Locator;
  readonly secaoGraxas: Locator;

  // =========================================================================
  // 6. CARDS DE PRODUTOS E REGRAS DE PREÇO
  // =========================================================================
  readonly gridProdutos: Locator;
  readonly cardProduto: Locator;
  readonly linkVerDetalhes: Locator;

  // =========================================================================
  // 7. MODAL DE DETALHES TÉCNICOS DO PRODUTO
  // =========================================================================
  readonly modalDetalhesProduto: Locator;
  readonly imagemAmpliadaProduto: Locator;
  readonly tituloDetalhesProduto: Locator;
  readonly especificacoesProduto: Locator;
  readonly botaoFecharModalDetalhes: Locator;

  // =========================================================================
  // 8. CONTROLES DE PAGINAÇÃO
  // =========================================================================
  readonly containerPaginacao: Locator;
  readonly botaoPrimeiraPagina: Locator;
  readonly botaoPaginaAnterior: Locator;
  readonly botaoProximaPagina: Locator;
  readonly botaoUltimaPagina: Locator;

  // =========================================================================
  // 9. CARRINHO DE COMPRAS E CHECKOUT MULTIMODAL
  // =========================================================================
  readonly containerCarrinho: Locator;
  readonly blocoCombustiveisCarrinho: Locator;
  readonly blocoLubrificantesCarrinho: Locator;
  readonly acordeonLubrificanteComPreco: Locator;
  readonly botaoExcluirItemLubrificante: Locator;
  readonly mensagemDisponibilidadeComercial: Locator;
  readonly botaoContinuarCarrinho: Locator;
  readonly emptyStateCarrinho: Locator;
  readonly botaoExplorarCatalogo: Locator;

  // Fechamento e Pagamento
  readonly opcaoBoletoPrazo: Locator;
  readonly botaoFinalizarPedido: Locator;

  // Confirmação de Sucesso
  readonly telaSucessoPedido: Locator;
  readonly mensagemSucessoPedido: Locator;
  readonly numeroProtocolo: Locator;
  readonly tagStatusConfirmado: Locator;
  readonly botaoAcompanharPedido: Locator;

  // Diálogo de confirmação de exclusão
  readonly dialogConfirmacaoExclusao: Locator;
  readonly botaoConfirmarExclusaoModal: Locator;

  constructor(page: Page) {
    super(page);

    // 1. Header e Contexto
    this.infoPostoHeader = page.locator('text=/\\d+\\s*-\\s*AUTO POSTO/i, [data-testid="header-client-info"]').first();
    this.botaoTrocaPosto = page.locator('[aria-label="Trocar posto"], [data-testid="btn-switch-client"]').first();
    this.iconeCarrinho = page.locator('[aria-label="Carrinho de compras"], [data-testid="cart-icon"], a[href*="carrinho"]').first();
    this.badgeQtdCarrinho = page.locator('[data-testid="cart-badge"], .cart-badge').first();
    this.iconeNotificacoes = page.locator('[aria-label="Notificações"], [data-testid="notifications-icon"]').first();
    this.cardContextoPedido = page.locator('[data-testid="order-context-card"], .order-context').first();
    this.labelRecebedor = page.locator('text=Recebedor').locator('..');
    this.labelModalidadeEntrega = page.locator('text=Modalidade de Entrega, text=CIF, text=FOB').first();
    this.labelBaseAtendimento = page.locator('text=Base, text=BASE CENTRAL').first();
    this.seletorBaseAtendimento = page.locator('[data-testid="base-selector"], text=Base').locator('..').first();
    this.alertaValidacaoBase = page.locator('text=/A base pode precisar de validação para lubrificantes/i');
    this.opcaoModalidadeCif = page.locator('text=/CIF/i').first();
    this.opcaoModalidadeFob = page.locator('text=/FOB/i').first();

    // 2. Atalho Rápido Home
    this.secaoLubrificantesHome = page.locator('section, div').filter({ hasText: 'Lubrificantes' }).first();
    this.botaoAcessarCatalogoCompleto = page.getByRole('button', { name: /Acessar catálogo completo/i })
      .or(page.locator('text=/Acessar cat[aá]logo completo/i').first());
    this.cardsAtalhoHome = page.locator('[data-testid="quick-lubricant-card"], .lubricant-shortcut-card');

    // 3. Blocos de Destaque
    this.blocoTopSegmento = page.locator('text=/TOP Lubrificantes por segmento/i').locator('..').locator('..');
    this.blocoTopRegiao = page.locator('text=/TOP Lubrificantes na sua região/i').locator('..').locator('..');
    this.linkVerTodosTopSegmento = this.blocoTopSegmento.locator('text=/Ver todos/i').first();
    this.linkVerTodosTopRegiao = this.blocoTopRegiao.locator('text=/Ver todos/i').first();
    this.containerTopDetalhes = page.locator('[data-testid="top-details-container"], .top-details-page');

    // 4. Busca e Filtros Fixos
    this.barraNavegacaoFixa = page.locator('[data-testid="sticky-search-nav"], .sticky-search-bar').first();
    this.campoBuscaLubrificantes = page.getByPlaceholder(/Buscar em todos os lubrificantes/i);
    this.botaoOrdenar = page.getByRole('button', { name: /Ordenar/i }).or(page.locator('text=/Ordenar/i').first());
    this.botaoCategoriasModal = page.getByRole('button', { name: /Categorias/i }).or(page.locator('text=/Categorias/i').first());
    this.modalOrdenacao = page.locator('[role="dialog"]').filter({ hasText: /Ordenar/i });
    this.modalCategoriasArvore = page.locator('[role="dialog"]').filter({ hasText: /Categorias/i });
    this.emptyStateBusca = page.locator('[data-testid="search-empty-state"], text=/Nenhum lubrificante encontrado/i');
    this.botaoLimparBusca = page.locator('button:has-text("Limpar busca"), [data-testid="btn-clear-search"]').first();

    // 5. Categorias e N4
    this.menuCategoriasHorizontal = page.locator('[data-testid="categories-horizontal-nav"], .categories-pills').first();
    this.secaoAutomotivos = page.locator('text=/Automotivos/i').locator('..');
    this.pilulaTodos = page.getByRole('button', { name: 'Todos' }).or(page.locator('text=Todos').first());
    this.pilulaMotor = page.getByRole('button', { name: 'Motor' }).or(page.locator('text=Motor').first());
    this.pilulaTransmissao = page.getByRole('button', { name: /Transmiss[aã]o/i }).or(page.locator('text=/Transmiss[aã]o/i').first());
    this.pilulaVeiculosPesadosN3 = page.getByRole('button', { name: /Ve[ií]culos pesados/i })
      .or(page.locator('text=/Ve[ií]culos pesados/i').first());
    this.containerRefinamentoN4 = page.locator('[data-testid="n4-refinement-container"], .n4-refinement');
    this.seletorDropdownN4 = page.locator('[data-testid="n4-select"], select[name="n4"], [aria-haspopup="listbox"]').first();
    this.opcaoN4Subcategoria1 = page.locator('text=/Subcategoria N4\\s*-\\s*1/i').first();
    this.opcaoN4Subcategoria2 = page.locator('text=/Subcategoria N4\\s*-\\s*2/i').first();

    this.secaoEmbarcacoes = page.locator('text=/Embarcações/i').locator('..');
    this.secaoFerroviarios = page.locator('text=/Ferroviários/i').locator('..');
    this.secaoIndustriais = page.locator('text=/Industriais/i').locator('..');
    this.secaoGraxas = page.locator('text=/Graxas|Fluidos/i').locator('..');

    // 6. Cards de Produtos
    this.gridProdutos = page.locator('[data-testid="lubricants-grid"], .products-grid');
    this.cardProduto = page.locator('[data-testid="product-card"], .product-card');
    this.linkVerDetalhes = page.locator('text=/Ver detalhes/i');

    // 7. Modal de Detalhes
    this.modalDetalhesProduto = page.locator('[role="dialog"], [data-testid="product-details-modal"]').filter({ hasText: /TECHLUB|Detalhes/i });
    this.imagemAmpliadaProduto = this.modalDetalhesProduto.locator('img').first();
    this.tituloDetalhesProduto = this.modalDetalhesProduto.locator('h2, h3, .product-title').first();
    this.especificacoesProduto = this.modalDetalhesProduto.locator('.specs, .technical-sheet, text=/Viscosidade|Embalagem|SAE/i');
    this.botaoFecharModalDetalhes = this.modalDetalhesProduto.locator('[aria-label="Fechar"], button:has-text("Fechar"), .close-modal').first();

    // 8. Paginação
    this.containerPaginacao = page.locator('[data-testid="pagination-container"], .pagination-bar');
    this.botaoPrimeiraPagina = page.locator('button:has-text("|<"), [aria-label="Primeira página"]');
    this.botaoPaginaAnterior = page.locator('button:has-text("<"), [aria-label="Página anterior"]');
    this.botaoProximaPagina = page.locator('button:has-text(">"), [aria-label="Próxima página"]');
    this.botaoUltimaPagina = page.locator('button:has-text(">|"), [aria-label="Última página"]');

    // 9. Carrinho Multimodal e Checkout
    this.containerCarrinho = page.locator('[data-testid="cart-container"], .cart-page');
    this.blocoCombustiveisCarrinho = page.locator('text=/Combustíveis Claros/i').locator('..');
    this.blocoLubrificantesCarrinho = page.locator('text=/Lubrificantes/i').locator('..');
    this.acordeonLubrificanteComPreco = page.locator('[data-testid="lubricant-accordion"], .accordion-lubricant');
    this.botaoExcluirItemLubrificante = page.locator('[aria-label="Remover item"], [data-testid="delete-item"], .icon-trash').first();
    this.mensagemDisponibilidadeComercial = page.locator('text=/Os valores e disponibilidade dos lubrificantes serão confirmados pela equipe comercial/i');
    this.botaoContinuarCarrinho = page.getByRole('button', { name: /Continuar|Avançar|Revisar pedido/i })
      .or(page.locator('button:has-text("Continuar"), [data-testid="btn-continue-checkout"]').first());
    this.emptyStateCarrinho = page.locator('[data-testid="cart-empty-state"], text=/Seu carrinho está vazio/i');
    this.botaoExplorarCatalogo = page.locator('button:has-text("Explorar catálogo"), a:has-text("Explorar catálogo")').first();

    // Fechamento e Pagamento
    this.opcaoBoletoPrazo = page.locator('text=/Boleto a Prazo|Linha de Crédito|Faturado/i').first();
    this.botaoFinalizarPedido = page.getByRole('button', { name: /Finalizar pedido|Confirmar pedido/i })
      .or(page.locator('button:has-text("Finalizar pedido"), [data-testid="btn-finish-order"]').first());

    // Tela de Sucesso
    this.telaSucessoPedido = page.locator('[data-testid="order-success-container"], .order-success-page');
    this.mensagemSucessoPedido = page.locator('text=/Pedido realizado com sucesso/i');
    this.numeroProtocolo = page.locator('[data-testid="order-protocol"], text=/Protocolo|Pedido\\s*#/i').first();
    this.tagStatusConfirmado = page.locator('text=/Confirmado|Em processamento/i').first();
    this.botaoAcompanharPedido = page.getByRole('button', { name: /Acompanhar pedido/i })
      .or(page.locator('button:has-text("Acompanhar pedido")').first());

    // Diálogo de exclusão
    this.dialogConfirmacaoExclusao = page.locator('[role="dialog"]').filter({ hasText: /Remover item|Excluir/i });
    this.botaoConfirmarExclusaoModal = page.locator('button:has-text("Sim"), button:has-text("Confirmar"), [data-testid="btn-confirm-delete"]').first();
  }

  // =========================================================================
  // MÉTODOS DE AÇÃO DE ALTO NÍVEL
  // =========================================================================

  /**
   * Navega para a Home ou Catálogo diretamente
   */
  async acessarHome(): Promise<void> {
    await this.navigateTo('/');
  }

  async acessarCatalogoDireto(): Promise<void> {
    await this.navigateTo('/catalogo-lubrificantes');
  }

  /**
   * Clica no atalho rápido de Lubrificantes na Home
   */
  async acessarCatalogoPelaHome(): Promise<void> {
    await this.botaoAcessarCatalogoCompleto.click();
  }

  /**
   * Localiza o card de um produto específico pelo nome (ex: "TECHLUB SYNTH 5W-30")
   */
  obterCardProduto(nomeProduto: string): Locator {
    return this.page.locator('[data-testid="product-card"], .product-card, div').filter({ hasText: nomeProduto }).first();
  }

  /**
   * Adiciona um produto ao carrinho clicando no botão "+"
   */
  async adicionarProdutoAoPedido(nomeProduto: string): Promise<void> {
    const card = this.obterCardProduto(nomeProduto);
    const botaoAdicionar = card.locator('button:has-text("+"), [aria-label*="Adicionar"], [data-testid="btn-add-product"]').first();
    await botaoAdicionar.click();
  }

  /**
   * Abre o modal de detalhes de um produto
   */
  async abrirDetalhesProduto(nomeProduto: string): Promise<void> {
    const card = this.obterCardProduto(nomeProduto);
    const linkDetalhes = card.locator('text=/Ver detalhes/i').first();
    await linkDetalhes.click();
  }

  /**
   * Filtra por categoria N3 e refina no nível N4
   */
  async filtrarPorCategoriaN3(nomeCategoriaN3: string): Promise<void> {
    const pilula = this.page.locator('button, .pill').filter({ hasText: nomeCategoriaN3 }).first();
    await pilula.click();
  }

  async selecionarSubcategoriaN4(nomeSubcategoriaN4: string): Promise<void> {
    if (await this.seletorDropdownN4.isVisible()) {
      await this.seletorDropdownN4.click();
      await this.page.locator(`text=${nomeSubcategoriaN4}`).first().click();
    } else {
      await this.page.locator(`text=${nomeSubcategoriaN4}`).first().click();
    }
  }

  /**
   * Realiza busca textual e limpa a busca
   */
  async buscarProduto(termo: string): Promise<void> {
    await this.campoBuscaLubrificantes.fill(termo);
    await this.campoBuscaLubrificantes.press('Enter');
  }

  async limparBusca(): Promise<void> {
    if (await this.botaoLimparBusca.isVisible()) {
      await this.botaoLimparBusca.click();
    } else {
      await this.campoBuscaLubrificantes.fill('');
    }
  }

  /**
   * Abre modal de ordenação e seleciona critério
   */
  async ordenarPor(criterio: string): Promise<void> {
    await this.botaoOrdenar.click();
    await this.page.locator(`text=${criterio}`).first().click();
  }

  /**
   * Altera a modalidade de entrega para CIF ou FOB
   */
  async selecionarModalidade(modalidade: 'CIF' | 'FOB'): Promise<void> {
    if (await this.labelModalidadeEntrega.isVisible()) {
      await this.labelModalidadeEntrega.click();
      if (modalidade === 'CIF') {
        await this.opcaoModalidadeCif.click();
      } else {
        await this.opcaoModalidadeFob.click();
      }
    }
  }

  /**
   * Altera a base de atendimento
   */
  async selecionarBase(nomeBase: string): Promise<void> {
    await this.seletorBaseAtendimento.click();
    await this.page.locator(`text=${nomeBase}`).first().click();
  }

  /**
   * Navega para a página desejada na paginação numérica
   */
  async irParaPagina(numeroPagina: number): Promise<void> {
    const botaoNum = this.containerPaginacao.locator(`button:has-text("${numeroPagina}"), [aria-label="Página ${numeroPagina}"]`).first();
    await botaoNum.click();
  }

  /**
   * Abre o carrinho de compras
   */
  async abrirCarrinho(): Promise<void> {
    await this.iconeCarrinho.click();
  }

  /**
   * Altera a quantidade de um item no acordeão do carrinho
   */
  async incrementarQuantidadeItem(nomeProduto: string): Promise<void> {
    const acordeon = this.containerCarrinho.locator('div, section').filter({ hasText: nomeProduto }).first();
    const btnIncrementar = acordeon.locator('button:has-text("+"), [aria-label="Aumentar quantidade"]').first();
    await btnIncrementar.click();
  }

  /**
   * Remove um item do carrinho
   */
  async removerItemDoCarrinho(nomeProduto: string): Promise<void> {
    const acordeon = this.containerCarrinho.locator('div, section').filter({ hasText: nomeProduto }).first();
    const btnLixeira = acordeon.locator('[aria-label="Remover item"], [data-testid="delete-item"], .icon-trash').first();
    await btnLixeira.click();

    // Se houver diálogo de confirmação, clica em confirmar
    if (await this.dialogConfirmacaoExclusao.isVisible({ timeout: 2000 }).catch(() => false)) {
      await this.botaoConfirmarExclusaoModal.click();
    }
  }

  /**
   * Avança para o fechamento e finaliza o pedido
   */
  async avancarParaFechamento(): Promise<void> {
    await this.botaoContinuarCarrinho.click();
  }

  async selecionarFormaPagamento(): Promise<void> {
    if (await this.opcaoBoletoPrazo.isVisible({ timeout: 3000 }).catch(() => false)) {
      await this.opcaoBoletoPrazo.click();
    }
  }

  async finalizarPedido(): Promise<void> {
    await this.botaoFinalizarPedido.click();
  }
}
