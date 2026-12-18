import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export interface DadosTransporte {
  tipoTransporte?: 'frota_propria' | 'terceirizado';
  cpfMotorista?: string;
  nomeMotorista?: string;
  cnhMotorista?: string;
  placaVeiculo?: string;
  placaCarreta?: string;
  tipoVeiculo?: 'Toco' | 'Truck' | 'Carreta' | 'Bitrem' | string;
}

export class CadastroTransportePage extends BasePage {
  // 1. Etapa de Seleção de Pedido e Janela Operacional
  readonly cardPedidoDisponivel: Locator;
  readonly campoDataEntrega: Locator;
  readonly radioTurnoManha: Locator;
  readonly radioTurnoTarde: Locator;
  readonly radioTurnoNoite: Locator;

  // 2. Etapa de Transporte Pós-Pedido (Opção B)
  readonly radioFrotaPropria: Locator;
  readonly radioTransportadoraTerceirizada: Locator;
  readonly campoCpfMotorista: Locator;
  readonly campoNomeMotorista: Locator;
  readonly campoCnhMotorista: Locator;
  readonly campoPlacaVeiculo: Locator;
  readonly campoPlacaCarreta: Locator;
  readonly selectTipoVeiculo: Locator;

  // 3. Ações e Confirmação
  readonly botaoAvancar: Locator;
  readonly botaoConfirmarProgramacao: Locator;
  readonly elementoProtocolo: Locator;
  readonly tagStatusProgramado: Locator;
  readonly alertaErroValidacao: Locator;

  constructor(page: Page) {
    super(page);

    // Seleção de Pedido e Janela
    this.cardPedidoDisponivel = page.locator('[data-testid="card-pedido-techlub"], .card-pedido').first();
    this.campoDataEntrega = page.getByLabel('Data de Entrega').or(page.locator('input[type="date"]')).first();
    this.radioTurnoManha = page.locator('text=Manhã, [value="manha"]').first();
    this.radioTurnoTarde = page.locator('text=Tarde, [value="tarde"]').first();
    this.radioTurnoNoite = page.locator('text=Noite, [value="noite"]').first();

    // Dados de Transporte (Pós-Pedido)
    this.radioFrotaPropria = page.locator('text=Frota Própria, [value="propria"]').first();
    this.radioTransportadoraTerceirizada = page.locator('text=Transportadora Terceirizada, [value="terceira"]').first();
    this.campoCpfMotorista = page.getByPlaceholder('000.000.000-00').or(page.getByLabel('CPF do Motorista')).first();
    this.campoNomeMotorista = page.getByPlaceholder('Nome completo').or(page.getByLabel('Nome do Motorista')).first();
    this.campoCnhMotorista = page.getByPlaceholder('Número da CNH').or(page.getByLabel('CNH')).first();
    this.campoPlacaVeiculo = page.getByPlaceholder('Placa do Cavalo / Veículo').or(page.getByLabel('Placa do Veículo')).first();
    this.campoPlacaCarreta = page.getByPlaceholder('Placa da Carreta').or(page.getByLabel('Placa da Carreta')).first();
    this.selectTipoVeiculo = page.getByLabel('Tipo de Veículo').or(page.locator('select[name="tipoVeiculo"]')).first();

    // Confirmação e Validação
    this.botaoAvancar = page.getByRole('button', { name: 'Avançar' }).or(page.locator('button:has-text("Avançar")')).first();
    this.botaoConfirmarProgramacao = page.getByRole('button', { name: 'Confirmar Programação' }).or(page.locator('button:has-text("Confirmar")')).first();
    this.elementoProtocolo = page.locator('[data-testid="numero-protocolo"], .protocolo-sucesso').first();
    this.tagStatusProgramado = page.locator('text="Programado"').first();
    this.alertaErroValidacao = page.locator('[role="alert"], .mensagem-erro').first();
  }

  /**
   * Seleciona o primeiro pedido com saldo disponível de lubrificantes.
   */
  async selecionarPrimeiroPedido(): Promise<void> {
    if (await this.cardPedidoDisponivel.isVisible()) {
      await this.cardPedidoDisponivel.click();
    }
  }

  /**
   * Define o turno de agendamento na base (Manhã / Tarde / Noite).
   */
  async selecionarTurno(turno: 'Manhã' | 'Tarde' | 'Noite'): Promise<void> {
    if (turno === 'Manhã') await this.radioTurnoManha.click();
    else if (turno === 'Tarde') await this.radioTurnoTarde.click();
    else if (turno === 'Noite') await this.radioTurnoNoite.click();
  }

  /**
   * Preenche o formulário de transporte pós-pedido conforme os dados fornecidos.
   */
  async preencherDadosTransporte(dados: DadosTransporte): Promise<void> {
    if (dados.tipoTransporte === 'frota_propria') {
      await this.radioFrotaPropria.click();
    } else if (dados.tipoTransporte === 'terceirizado') {
      await this.radioTransportadoraTerceirizada.click();
    }

    if (dados.cpfMotorista) {
      await this.campoCpfMotorista.fill(dados.cpfMotorista);
    }
    if (dados.nomeMotorista) {
      await this.campoNomeMotorista.fill(dados.nomeMotorista);
    }
    if (dados.cnhMotorista) {
      await this.campoCnhMotorista.fill(dados.cnhMotorista);
    }
    if (dados.placaVeiculo) {
      await this.campoPlacaVeiculo.fill(dados.placaVeiculo);
    }
    if (dados.placaCarreta) {
      await this.campoPlacaCarreta.fill(dados.placaCarreta);
    }
    if (dados.tipoVeiculo) {
      await this.selectTipoVeiculo.selectOption({ label: dados.tipoVeiculo });
    }
  }

  /**
   * Finaliza o agendamento clicando no botão de confirmação.
   */
  async confirmarProgramacao(): Promise<void> {
    await this.botaoConfirmarProgramacao.click();
  }

  /**
   * Obtém o texto do protocolo gerado.
   */
  async obterNumeroProtocolo(): Promise<string> {
    await this.elementoProtocolo.waitFor({ state: 'visible', timeout: 10000 });
    return (await this.elementoProtocolo.textContent()) || '';
  }
}
