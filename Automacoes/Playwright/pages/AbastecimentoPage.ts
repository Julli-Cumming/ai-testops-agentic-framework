import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AbastecimentoPage extends BasePage {
  readonly btnAbastecer: Locator;
  readonly combustivelGasolinaGrid: Locator;
  readonly btnConfirmarCombustivel: Locator;
  readonly opcaoCartaoCredito: Locator;
  readonly btnPagarFinalizar: Locator;
  readonly msgSucesso: Locator;
  readonly pontosCreditados: Locator;

  constructor(page: Page) {
    super(page);
    this.btnAbastecer = page.getByRole('button', { name: /abastecer agora|abastecer/i });
    this.combustivelGasolinaGrid = page.getByText(/gasolina grid/i);
    this.btnConfirmarCombustivel = page.getByRole('button', { name: /confirmar combustível|avançar/i });
    this.opcaoCartaoCredito = page.getByText(/cartão de crédito cadastrado/i);
    this.btnPagarFinalizar = page.getByRole('button', { name: /pagar e finalizar|confirmar pagamento/i });
    this.msgSucesso = page.getByText(/abastecimento concluído com sucesso/i);
    this.pontosCreditados = page.getByText(/pontos fidelidade creditados/i);
  }

  async selecionarCombustivel(): Promise<void> {
    await this.btnAbastecer.click();
    await this.combustivelGasolinaGrid.click();
    await this.btnConfirmarCombustivel.click();
  }

  async pagarComCartao(): Promise<void> {
    await this.opcaoCartaoCredito.click();
    await this.btnPagarFinalizar.click();
  }
}
