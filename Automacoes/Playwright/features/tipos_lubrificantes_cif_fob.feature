# language: pt
@TESTOPS @B2B @Lubrificantes @TiposLubrificantes @CIF @FOB
Funcionalidade: Catálogo Segmentado por Tipos de Lubrificantes e Modalidades CIF e FOB (TechLub B2B)
  Como um comprador ou gestor operacional de diferentes segmentos (Automotivo, Náutico, Ferroviário, Industrial e Transporte)
  Quero navegar especificamente pelo tipo de lubrificante adequado para minha frota ou operação
  E escolher se desejo entrega no meu endereço (CIF) ou retirada direta na base autorizada da EnergyCorp (FOB)
  Para garantir precisão técnica nos produtos adquiridos e flexibilidade logística de abastecimento

  Contexto:
    Dado que o usuário está autenticado na plataforma B2B da EnergyCorp
    E o posto ou cliente "50001 - POSTO EXEMPLO LOREM IPSUM" está selecionado

  # =========================================================================
  # 1. TIPO: LUBRIFICANTES AUTOMOTIVOS (LEVES E PESADOS / DIESEL)
  # =========================================================================

  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-6001
  # Resumo: [Sofist] [C] [TechLub Automotivos - CIF] - Comprar lubrificante automotivo linha pesada (Diesel) com entrega CIF
  # Prioridade: Highest | Test Type: Cucumber | Pasta Xray: /B2B/Lubrificantes/Tipos/Automotivos/CIF
  @web @mobile @automotivos @cif @smoke
  Cenário: [Sofist] [C] [TechLub Automotivos - CIF] - Comprar lubrificante automotivo linha pesada (Diesel) com entrega CIF
    Dado que a modalidade de entrega está configurada como "CIF" na base "BASE CENTRAL (Padrão)"
    Quando o usuário navegar até o catálogo e selecionar a categoria "Automotivos"
    E selecionar a subcategoria N3 "Veículos pesados (diesel)"
    E localizar o produto "TECHLUB DIESEL TURBO 15W-40" na embalagem "Tambor 200 Litros"
    E clicar no botão "+" para adicionar o item ao pedido
    Quando acessar o carrinho de compras
    Então o produto deve constar no bloco de "Lubrificantes - CIF - BASE CENTRAL (Padrão)" com acordeão retrátil
    Quando o usuário avançar para a finalização do pedido
    E confirmar a data de entrega desejada no endereço cadastrado
    E concluir o pedido
    Então o sistema deve gerar o protocolo com a modalidade "CIF" e status "Confirmado"

  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-6002
  # Resumo: [Sofist] [C] [TechLub Automotivos - FOB] - Comprar lubrificante automotivo linha pesada (Diesel) com retirada FOB na base
  # Prioridade: High | Test Type: Cucumber | Pasta Xray: /B2B/Lubrificantes/Tipos/Automotivos/FOB
  @web @mobile @automotivos @fob
  Cenário: [Sofist] [C] [TechLub Automotivos - FOB] - Comprar lubrificante automotivo linha pesada (Diesel) com retirada FOB na base
    Dado que o usuário altera a modalidade para "FOB (Retirada na Base)" na base "BASE CENTRAL (Padrão)"
    Quando acessar a categoria "Automotivos" e subcategoria "Motor"
    E adicionar o produto "TECHLUB SYNTH 5W-30" na embalagem "Tambor 200 Litros"
    Quando acessar o carrinho de compras
    Então o produto deve constar no bloco "Lubrificantes - FOB - BASE CENTRAL (Padrão)"
    E deve exibir o campo para agendamento de data e horário de carregamento na base
    Quando o usuário concluir o pedido
    Então o protocolo deve conter as instruções de retirada FOB e autorização de carregamento

  # =========================================================================
  # 2. TIPO: LUBRIFICANTES NÁUTICOS / EMBARCAÇÕES (2T E 4T)
  # =========================================================================

  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-6003
  # Resumo: [Sofist] [C] [TechLub Embarcações - CIF] - Comprar lubrificante náutico para motor 2 tempos com entrega CIF
  # Prioridade: High | Test Type: Cucumber | Pasta Xray: /B2B/Lubrificantes/Tipos/Embarcacoes/CIF
  @web @mobile @embarcacoes @nautico @cif
  Cenário: [Sofist] [C] [TechLub Embarcações - CIF] - Comprar lubrificante náutico para motor 2 tempos com entrega CIF
    Dado que a modalidade de entrega está configurada como "CIF"
    Quando o usuário selecionar a categoria "Embarcações"
    E clicar na pílula "Motor 2 tempos"
    E localizar o produto "TECHLUB NAUTICO 2T" na embalagem "Caixa 24x1L"
    E adicionar o produto ao pedido
    Quando acessar o carrinho de compras
    Então a regra comercial de preço deve indicar "Por Caixa" respeitando a embalagem náutica
    Quando o usuário avançar e confirmar o endereço de entrega marítimo/fluvial
    E clicar em "Finalizar pedido"
    Então o pedido de lubrificante náutico CIF deve ser processado com sucesso

  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-6004
  # Resumo: [Sofist] [C] [TechLub Embarcações - FOB] - Comprar lubrificante náutico para motor 4 tempos com retirada FOB na base
  # Prioridade: Medium | Test Type: Cucumber | Pasta Xray: /B2B/Lubrificantes/Tipos/Embarcacoes/FOB
  @web @mobile @embarcacoes @nautico @fob
  Cenário: [Sofist] [C] [TechLub Embarcações - FOB] - Comprar lubrificante náutico para motor 4 tempos com retirada FOB na base
    Dado que a modalidade está definida como "FOB (Retirada na Base)"
    Quando o usuário navegar até "Embarcações" e selecionar "Motor 4 tempos"
    E adicionar o produto "TECHLUB NAUTICO 4T" na embalagem "Tambor 200 Litros"
    Quando acessar o carrinho de compras
    Então o item deve indicar a retirada na base portuária/distribuidora selecionada
    Quando o usuário confirmar a transportadora e concluir o agendamento
    Então o comprovante FOB de retirada de lubrificante náutico deve ser emitido com sucesso

  # =========================================================================
  # 3. TIPO: LUBRIFICANTES FERROVIÁRIOS (TRANSMISSÃO E TRILHOS / FLANGE)
  # =========================================================================

  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-6005
  # Resumo: [Sofist] [C] [TechLub Ferroviários - CIF] - Comprar lubrificante ferroviário para transmissão e trilhos com entrega CIF
  # Prioridade: High | Test Type: Cucumber | Pasta Xray: /B2B/Lubrificantes/Tipos/Ferroviarios/CIF
  @web @mobile @ferroviarios @cif
  Cenário: [Sofist] [C] [TechLub Ferroviários - CIF] - Comprar lubrificante ferroviário para transmissão e trilhos com entrega CIF
    Dado que a modalidade de entrega está configurada como "CIF"
    Quando o usuário scrollar até a seção de categorias "Ferroviários"
    E clicar na pílula "Trilhos"
    E adicionar o produto "TECHLUB FERROVIARIO TRILHO" na embalagem "Tambor 200 Litros"
    Quando acessar o carrinho de compras
    Então o lubrificante ferroviário deve ser exibido com acordeão retrátil e especificações técnicas
    Quando o usuário avançar para a finalização e definir a entrega no pátio ferroviário
    E confirmar o fechamento
    Então o pedido CIF ferroviário deve ser confirmado com sucesso

  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-6006
  # Resumo: [Sofist] [C] [TechLub Ferroviários - FOB] - Comprar lubrificante ferroviário com retirada FOB na base
  # Prioridade: Medium | Test Type: Cucumber | Pasta Xray: /B2B/Lubrificantes/Tipos/Ferroviarios/FOB
  @web @mobile @ferroviarios @fob
  Cenário: [Sofist] [C] [TechLub Ferroviários - FOB] - Comprar lubrificante ferroviário com retirada FOB na base
    Dado que a modalidade de recebimento está configurada como "FOB (Retirada na Base)"
    Quando selecionar a categoria "Ferroviários" e a pílula "Transmissão"
    E adicionar o produto "TECHLUB FERROVIARIO TRANSMISSAO" ao carrinho
    Quando acessar o carrinho e avançar para o fechamento
    Então o sistema deve solicitar os dados da composição ou veículo transportador para retirada
    Quando o usuário finalizar o pedido
    Então o protocolo FOB ferroviário deve ser emitido com instruções operacionais de carregamento

  # =========================================================================
  # 4. TIPO: LUBRIFICANTES INDUSTRIAIS E HIDRÁULICOS
  # =========================================================================

  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-6007
  # Resumo: [Sofist] [C] [TechLub Industriais - CIF] - Comprar óleo industrial hidráulico com entrega programada CIF
  # Prioridade: High | Test Type: Cucumber | Pasta Xray: /B2B/Lubrificantes/Tipos/Industriais/CIF
  @web @mobile @industriais @hidraulicos @cif
  Cenário: [Sofist] [C] [TechLub Industriais - CIF] - Comprar óleo industrial hidráulico com entrega programada CIF
    Dado que a modalidade de entrega está definida como "CIF"
    Quando o usuário selecionar a categoria "Industriais" e a subcategoria "Hidráulicos"
    E localizar o produto "TECHLUB INDUSTRIAL HIDRAULICO 68" na embalagem "Tambor 200 Litros"
    E adicionar o produto ao pedido
    Quando acessar o carrinho de compras
    Então o valor unitário deve refletir a precificação industrial por tambor ou por litro
    Quando o usuário avançar e confirmar o agendamento de entrega na fábrica
    E concluir a compra
    Então o protocolo CIF de lubrificante industrial deve ser gerado com sucesso

  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-6008
  # Resumo: [Sofist] [C] [TechLub Industriais - FOB] - Comprar óleo industrial para engrenagens com retirada FOB na base
  # Prioridade: Medium | Test Type: Cucumber | Pasta Xray: /B2B/Lubrificantes/Tipos/Industriais/FOB
  @web @mobile @industriais @engrenagens @fob
  Cenário: [Sofist] [C] [TechLub Industriais - FOB] - Comprar óleo industrial para engrenagens com retirada FOB na base
    Dado que a modalidade está definida como "FOB (Retirada na Base)"
    Quando selecionar a categoria "Industriais" e a subcategoria "Engrenagens Industriais"
    E adicionar o produto "TECHLUB INDUSTRIAL GEAR 220" ao pedido
    Quando acessar o carrinho de compras
    Então o item deve indicar retirada direta na base e requerer agendamento de retirada
    Quando o usuário finalizar o pedido
    Então o sistema deve emitir o comprovante de autorização FOB com sucesso

  # =========================================================================
  # 5. TIPO: GRAXAS E FLUIDOS ESPECIAIS (CHASSI, ROLAMENTOS E MÚLTIPLAS APLICAÇÕES)
  # =========================================================================

  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-6009
  # Resumo: [Sofist] [C] [TechLub Graxas - CIF] - Comprar graxa lubrificante multiúso em balde/quilo com entrega CIF
  # Prioridade: High | Test Type: Cucumber | Pasta Xray: /B2B/Lubrificantes/Tipos/Graxas/CIF
  @web @mobile @graxas @cif
  Cenário: [Sofist] [C] [TechLub Graxas - CIF] - Comprar graxa lubrificante multiúso em balde/quilo com entrega CIF
    Dado que a modalidade de entrega está configurada como "CIF"
    Quando o usuário selecionar a categoria "Graxas e Fluidos Especiais"
    E localizar o produto "TECHLUB GRAXA CHASSI 2" na embalagem "Balde 20 Kg"
    Então a unidade de precificação deve exibir explicitamente "Por Quilo" ou "Por Balde"
    Quando o usuário adicionar a graxa ao pedido e acessar o carrinho
    E confirmar a entrega programada CIF
    E clicar em "Finalizar pedido"
    Então o pedido de graxa multiúso deve ser confirmado com sucesso no padrão de pesagem comercial

  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-6010
  # Resumo: [Sofist] [C] [TechLub Graxas - FOB] - Comprar graxa lubrificante com retirada FOB na base
  # Prioridade: Medium | Test Type: Cucumber | Pasta Xray: /B2B/Lubrificantes/Tipos/Graxas/FOB
  @web @mobile @graxas @fob
  Cenário: [Sofist] [C] [TechLub Graxas - FOB] - Comprar graxa lubrificante com retirada FOB na base
    Dado que o usuário define a modalidade como "FOB (Retirada na Base)"
    Quando selecionar a categoria "Graxas e Fluidos Especiais"
    E adicionar o produto "TECHLUB GRAXA ROLAMENTO LITH 2" na embalagem "Tambor 180 Kg" ao pedido
    Quando acessar o carrinho de compras
    Então deve exibir a segregação de retirada FOB com a mensagem de pesagem e carregamento
    Quando o usuário concluir o fechamento
    Então o protocolo FOB de retirada de graxas deve ser emitido com sucesso
