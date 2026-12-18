import { test, expect } from '@playwright/test';
import { ProgramacaoPage } from '../pages/ProgramacaoPage';
import { CadastroTransportePage } from '../pages/CadastroTransportePage';

test.describe('Jornada de Programação CIF de Lubrificantes - Opção B (FleetLog B2B)', () => {
  let programacaoPage: ProgramacaoPage;
  let transportePage: CadastroTransportePage;

  test.beforeEach(async ({ page }) => {
    programacaoPage = new ProgramacaoPage(page);
    transportePage = new CadastroTransportePage(page);

    // Navega para a raiz da aplicação configurada no baseURL
    await page.goto('/');
  });

  test('[TestOps QA] [C] [Web & Mobile - Programação CIF Opção B] - Realizar agendamento completo com cadastro de transporte pós-pedido', async ({ page }) => {
    await test.step('Dado que o usuário navega para a modalidade CIF de Lubrificantes', async () => {
      await programacaoPage.navegarParaCifLubrificantes();
    });

    await test.step('E seleciona o pedido com saldo de lubrificantes e define a janela operacional', async () => {
      await transportePage.selecionarPrimeiroPedido();
      await transportePage.selecionarTurno('Manhã');
    });

    await test.step('Quando preenche os dados de transporte na etapa pós-pedido', async () => {
      await transportePage.preencherDadosTransporte({
        tipoTransporte: 'frota_propria',
        cpfMotorista: '12345678901',
        nomeMotorista: 'Carlos Mendes',
        cnhMotorista: '98765432100',
        placaVeiculo: 'BRA2E19',
        tipoVeiculo: 'Truck'
      });
    });

    await test.step('E confirma a programação da carga', async () => {
      await transportePage.confirmarProgramacao();
    });

    await test.step('Então o sistema deve exibir a confirmação e o protocolo de agendamento', async () => {
      // Valida asserção declarativa com auto-waiting
      await expect(transportePage.elementoProtocolo.or(page.locator('text=Protocolo'))).toBeVisible({ timeout: 10000 });
      await expect(transportePage.tagStatusProgramado.or(page.locator('text=Programado'))).toBeVisible();
    });
  });

  test('[TestOps QA] [R] [Web & Mobile - Programação CIF Opção B] - Validar bloqueio de agendamento com placa de veículo inválida', async ({ page }) => {
    await test.step('Dado que o usuário navega para a modalidade CIF de Lubrificantes', async () => {
      await programacaoPage.navegarParaCifLubrificantes();
    });

    await test.step('E avança até a etapa de transporte pós-pedido', async () => {
      await transportePage.selecionarPrimeiroPedido();
      await transportePage.selecionarTurno('Tarde');
    });

    await test.step('Quando informa uma placa de veículo fora do padrão aceito', async () => {
      await transportePage.preencherDadosTransporte({
        placaVeiculo: 'PLACA99'
      });
    });

    await test.step('Então deve visualizar a mensagem de erro de validação de placa', async () => {
      await expect(transportePage.alertaErroValidacao.or(page.locator('text=placa'))).toBeVisible();
    });
  });
});
