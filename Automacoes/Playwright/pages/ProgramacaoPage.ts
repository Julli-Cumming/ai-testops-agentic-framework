import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProgramacaoPage extends BasePage {
  // Locators Desktop (Menu Lateral Verde B2B)
  readonly menuLateralProgramacao: Locator;
  readonly submenuFob: Locator;
  readonly submenuCif: Locator;
  readonly submenuCifLubrificantes: Locator;
  readonly submenuCongeneres: Locator;
  readonly submenuTransferencia: Locator;

  // Locators Mobile (Tela Programação e Bottom Bar)
  readonly campoBuscarServicoMobile: Locator;
  readonly cardFobMobile: Locator;
  readonly cardCifMobile: Locator;
  readonly cardCifLubrificantesMobile: Locator;
  readonly cardCongeneresMobile: Locator;
  readonly cardTransferenciaMobile: Locator;

  // Barra de Navegação Inferior (Mobile Bottom Navigation)
  readonly tabInicioMobile: Locator;
  readonly tabComprarMobile: Locator;
  readonly tabPedidosMobile: Locator;
  readonly tabEntregasMobile: Locator;
  readonly tabMenuMobile: Locator;

  constructor(page: Page) {
    super(page);

    // Desktop
    this.menuLateralProgramacao = page.locator('text=Programação, [aria-label="Programação"]').first();
    this.submenuFob = page.locator('text=Programação FOB').first();
    this.submenuCif = page.locator('text="CIF"').first();
    this.submenuCifLubrificantes = page.locator('text=CIF de Lubrificantes').first();
    this.submenuCongeneres = page.locator('text=Congêneres').first();
    this.submenuTransferencia = page.locator('text=Transferência').first();

    // Mobile
    this.campoBuscarServicoMobile = page.getByPlaceholder('Buscar serviço');
    this.cardFobMobile = page.locator('text=Programação FOB').first();
    this.cardCifMobile = page.locator('text="CIF"').first();
    this.cardCifLubrificantesMobile = page.locator('text=CIF de Lubrificantes').first();
    this.cardCongeneresMobile = page.locator('text=Congêneres').first();
    this.cardTransferenciaMobile = page.locator('text=Transferência').first();

    // Bottom Navigation
    this.tabInicioMobile = page.getByRole('button', { name: 'Início' }).or(page.locator('text=Início').first());
    this.tabComprarMobile = page.getByRole('button', { name: 'Comprar' }).or(page.locator('text=Comprar').first());
    this.tabPedidosMobile = page.getByRole('button', { name: 'Pedidos' }).or(page.locator('text=Pedidos').first());
    this.tabEntregasMobile = page.getByRole('button', { name: 'Entregas' }).or(page.locator('text=Entregas').first());
    this.tabMenuMobile = page.getByRole('button', { name: 'Menu' }).or(page.locator('text=Menu').first());
  }

  /**
   * Navega até a modalidade CIF de Lubrificantes detectando automaticamente se o viewport é Desktop ou Mobile.
   */
  async navegarParaCifLubrificantes(): Promise<void> {
    const isMobile = (this.page.viewportSize()?.width || 1920) < 768;

    if (isMobile) {
      // No Mobile, se não estiver na tela de programação, clica em Menu ou busca
      if (await this.tabMenuMobile.isVisible()) {
        await this.tabMenuMobile.click();
      }
      await this.cardCifLubrificantesMobile.click();
    } else {
      // No Desktop, clica no menu lateral Programação se necessário e seleciona CIF de Lubrificantes
      if (await this.menuLateralProgramacao.isVisible()) {
        await this.menuLateralProgramacao.click();
      }
      await this.submenuCifLubrificantes.click();
    }
  }

  /**
   * Navega até Programação FOB (Retirada em fábrica/CD).
   */
  async navegarParaFob(): Promise<void> {
    const isMobile = (this.page.viewportSize()?.width || 1920) < 768;
    if (isMobile) {
      await this.cardFobMobile.click();
    } else {
      if (await this.menuLateralProgramacao.isVisible()) {
        await this.menuLateralProgramacao.click();
      }
      await this.submenuFob.click();
    }
  }

  /**
   * Acessa a aba de Entregas no Mobile para validação cruzada (Cross-Platform).
   */
  async acessarEntregasMobile(): Promise<void> {
    await this.tabEntregasMobile.click();
  }

  /**
   * Acessa a aba de Pedidos no Mobile.
   */
  async acessarPedidosMobile(): Promise<void> {
    await this.tabPedidosMobile.click();
  }
}
