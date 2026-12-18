# language: pt
@TESTOPS @B2B @Lubrificantes @Logistica @AgendamentoTransporte @PosPedido
Funcionalidade: Agendamento Logístico e Cadastro de Transporte Pós-Pedido de Lubrificantes (CIF & FOB)
  Como um cliente, revendedor ou gestor logístico da EnergyCorp B2B
  Quero agendar a entrega (CIF) ou retirada (FOB) de lubrificantes e vincular os dados de transporte na etapa pós-pedido
  Para otimizar o tempo de operação com menor atrito e garantir a rastreabilidade da carga entre os canais Web e Mobile

  Contexto:
    Dado que o usuário está autenticado na plataforma de Negócios da EnergyCorp
    E possui pedidos liberados de lubrificantes na modalidade "CIF de Lubrificantes"

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-1001
  # Resumo: [Sofist] [C] [Web & Mobile - Agendamento Transporte Pós-Pedido] - Realizar agendamento completo com cadastro de transporte pós-pedido
  # Prioridade: Highest
  # Test Type: Cucumber
  # Pré-Condição: Pedido de lubrificante com saldo disponível em tambores ou baldes
  # Pasta Xray: /B2B/Programacao/CIF_Lubrificantes/OpcaoB
  # =========================================================================
  @web @mobile @regressao_critica
  Cenário: [Sofist] [C] [Web & Mobile - Agendamento Transporte Pós-Pedido] - Realizar agendamento completo com cadastro de transporte pós-pedido
    Quando navegar para a modalidade "CIF de Lubrificantes" no menu de Programação
    E selecionar o pedido disponível com saldo de lubrificantes
    E definir a data de entrega e a janela operacional no turno "Manhã"
    E preencher os dados de transporte na etapa pós-pedido:
      | tipo_transporte | frota_propria |
      | cpf_motorista   | 12345678901   |
      | nome_motorista  | Carlos Mendes |
      | placa_veiculo   | BRA2E19       |
      | tipo_veiculo    | Truck         |
    E confirmar a programação da carga
    Então o sistema deve gerar um número de protocolo de agendamento
    E o status da programação deve ser exibido como "Programado"

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-1002
  # Resumo: [Sofist] [C] [Cross-Platform - Agendamento Transporte Pós-Pedido] - Validar espelhamento de programação entre Web e Mobile
  # Prioridade: High
  # Test Type: Cucumber
  # Pré-Condição: Programação cadastrada via portal Web Desktop
  # Pasta Xray: /B2B/Programacao/CrossPlatform
  # =========================================================================
  @cross-platform @paridade_dados
  Cenário: [Sofist] [C] [Cross-Platform - Agendamento Transporte Pós-Pedido] - Validar espelhamento de programação entre Web e Mobile
    Dado que uma programação CIF de Lubrificantes foi finalizada com sucesso no portal Web Desktop
    Quando o usuário abrir o aplicativo Mobile com as mesmas credenciais
    E acessar a aba de navegação "Entregas"
    Então deve visualizar o card da programação contendo o mesmo número de protocolo
    E os dados de placa "BRA2E19" e motorista "Carlos Mendes" devem coincidir perfeitamente entre os canais

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-1003
  # Resumo: [Sofist] [R] [Web & Mobile - Agendamento Transporte Pós-Pedido] - Validar bloqueio de agendamento com placa de veículo inválida
  # Prioridade: Medium
  # Test Type: Cucumber
  # Pré-Condição: Usuário na etapa de preenchimento pós-pedido de transporte
  # Pasta Xray: /B2B/Programacao/Validacoes
  # =========================================================================
  @regressao @validacao
  Cenário: [Sofist] [R] [Web & Mobile - Agendamento Transporte Pós-Pedido] - Validar bloqueio de agendamento com placa de veículo inválida
    Quando navegar para a modalidade "CIF de Lubrificantes" no menu de Programação
    E selecionar o pedido disponível com saldo de lubrificantes
    E definir a data de entrega e a janela operacional no turno "Tarde"
    E preencher a placa do veículo com o valor inválido "PLACA99"
    E tentar avançar para a confirmação
    Então o sistema deve exibir a mensagem de validação "Formato de placa inválido. Utilize o padrão Mercosul ou tradicional"
    E o botão de confirmação da programação deve permanecer desabilitado
