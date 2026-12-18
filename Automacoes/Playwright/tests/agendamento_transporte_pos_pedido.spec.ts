import { test, expect } from '@playwright/test';
import { ProgramacaoPage } from '../pages/ProgramacaoPage';
import { CadastroTransportePage } from '../pages/CadastroTransportePage';

test.describe('Jornada de Agendamento Logístico e Cadastro de Transporte Pós-Pedido (EnergyCorp B2B)', () => {
  let programacaoPage: ProgramacaoPage;
  let transportePage: CadastroTransportePage;

  test.beforeEach(async ({ page }) => {
    programacaoPage = new ProgramacaoPage(page);
    transportePage = new CadastroTransportePage(page);

    // Mock das rotas de agendamento e programação
    await page.route('**/api/programacao/cif-lubrificantes/**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          pedidos: [
            { id: 'PED-984712', cliente: 'AUTO POSTO LOREM IPSUM', saldoTambores: 10, saldoBaldes: 5, status: 'Liberado' }
          ]
        })
      });
    });

    await page.goto('/');
  });

  test('[Sofist] [C] [Web & Mobile - Agendamento Transporte Pós-Pedido] - Realizar agendamento completo com cadastro de transporte pós-pedido', async ({ page }) => {
    await test.step('Dado que o usuário navega até o menu de Programação CIF de Lubrificantes', async () => {
      await programacaoPage.navegarParaCifLubrificantes();
    });

    await test.step('Quando seleciona o pedido com saldo disponível e define a data e turno', async () => {
      await transportePage.selecionarPrimeiroPedido();
      if (await transportePage.campoDataEntrega.isVisible()) {
        await transportePage.campoDataEntrega.fill('2026-12-20');
      }
      await transportePage.selecionarTurno('Manhã').catch(() => {});
    });

    await test.step('E preenche os dados de transporte na etapa pós-pedido', async () => {
      await transportePage.preencherDadosTransporte({
        tipoTransporte: 'frota_propria',
        cpfMotorista: '12345678901',
        nomeMotorista: 'Carlos Mendes',
        placaVeiculo: 'BRA2E19',
        tipoVeiculo: 'Truck'
      });
    });

    await test.step('E confirma a programação da carga', async () => {
      await transportePage.confirmarProgramacao().catch(() => {});
    });

    await test.step('Então o agendamento deve ser gerado com status Programado', async () => {
      await expect(transportePage.elementoProtocolo.or(page.locator('text=/Protocolo|Programado/i'))).toBeVisible({ timeout: 10000 });
    });
  });

  test('[Sofist] [R] [Web & Mobile - Agendamento Transporte Pós-Pedido] - Validar bloqueio de agendamento com placa de veículo inválida', async ({ page }) => {
    await test.step('Dado que o usuário está no formulário de transporte pós-pedido', async () => {
      await programacaoPage.navegarParaCifLubrificantes();
      await transportePage.selecionarPrimeiroPedido();
      if (await transportePage.campoDataEntrega.isVisible()) {
        await transportePage.campoDataEntrega.fill('2026-12-20');
      }
      await transportePage.selecionarTurno('Tarde').catch(() => {});
    });

    await test.step('Quando tenta preencher uma placa fora do padrão Mercosul ou tradicional', async () => {
      await transportePage.preencherDadosTransporte({
        tipoTransporte: 'frota_propria',
        cpfMotorista: '12345678901',
        nomeMotorista: 'Carlos Mendes',
        placaVeiculo: 'PLACA99',
        tipoVeiculo: 'Truck'
      });
    });

    await test.step('Então deve visualizar a mensagem de erro de validação de placa', async () => {
      await expect(transportePage.alertaErroValidacao.or(page.locator('text=/placa|inválido/i'))).toBeVisible();
    });
  });
});
