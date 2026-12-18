# language: pt
@TESTOPS @B2B @Lubrificantes @Carrinho @Checkout @ConclusaoCompra
Funcionalidade: Conclusão de Compra de Lubrificantes no Carrinho (1 ou Mais Produtos)
  Como um cliente, revendedor ou gestor de frotas da EnergyCorp B2B
  Quero adicionar um ou múltiplos lubrificantes ao carrinho, ajustar quantidades e finalizar o pedido
  Para garantir o suprimento regular de lubrificantes com agilidade, transparência de preços comerciais e rastreabilidade do protocolo gerado

  Contexto:
    Dado que o usuário está autenticado na plataforma B2B da EnergyCorp
    E o posto ou cliente "50001 - POSTO EXEMPLO LOREM IPSUM" está selecionado
    E a modalidade de atendimento está configurada como "CIF" na base "BASE CENTRAL (Padrão)"

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-4001
  # Resumo: [Sofist] [C] [TechLub Web & Mobile - Checkout] - Adicionar 1 produto de lubrificante ao carrinho e concluir a compra com sucesso
  # Prioridade: Highest
  # Test Type: Cucumber
  # Pré-Condição: Produto "TECHLUB SYNTH 5W-30" com saldo disponível no catálogo
  # Pasta Xray: /B2B/Lubrificantes/Checkout/ItemUnico
  # =========================================================================
  @web @mobile @checkout @item_unico @smoke
  Cenário: [Sofist] [C] [TechLub Web & Mobile - Checkout] - Adicionar 1 produto de lubrificante ao carrinho e concluir a compra com sucesso
    Dado que o usuário acessa o catálogo de lubrificantes
    Quando localizar o produto "TECHLUB SYNTH 5W-30" na embalagem "Tambor 200 Litros"
    E clicar no botão "+" para adicionar o produto ao pedido
    Então o botão deve mudar para o estado "Na lista" com ícone de confirmação
    E o ícone do carrinho deve indicar a quantidade "1" no badge superior
    Quando o usuário abrir o carrinho de compras
    Então deve visualizar o produto estruturado no bloco de "Lubrificantes" com acordeão retrátil
    E deve visualizar a base "BASE CENTRAL (Padrão)" e o aviso de validação da equipe comercial
    Quando clicar no botão "Continuar" para avançar ao fechamento do pedido
    E selecionar a forma de faturamento "Boleto a Prazo - Linha de Crédito EnergyCorp"
    E clicar no botão "Finalizar pedido"
    Então o sistema deve exibir a tela de sucesso com a mensagem "Pedido realizado com sucesso!"
    E deve apresentar o número de protocolo de agendamento e o status "Confirmado"

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-4002
  # Resumo: [Sofist] [C] [TechLub Web & Mobile - Checkout] - Adicionar múltiplos produtos de lubrificantes com ajuste de quantidade e concluir a compra
  # Prioridade: Highest
  # Test Type: Cucumber
  # Pré-Condição: Catálogo com produtos automotivos e de outras categorias disponíveis
  # Pasta Xray: /B2B/Lubrificantes/Checkout/MultiplosItens
  # =========================================================================
  @web @mobile @checkout @multiplos_itens @regressao_critica
  Cenário: [Sofist] [C] [TechLub Web & Mobile - Checkout] - Adicionar múltiplos produtos de lubrificantes com ajuste de quantidade e concluir a compra
    Dado que o usuário está no catálogo de lubrificantes
    Quando adicionar o produto "TECHLUB SYNTH 5W-30" na embalagem "Tambor 200 Litros"
    E filtrar pela categoria "Automotivos" e adicionar o produto "TECHLUB DIESEL TURBO 15W-40" na embalagem "Balde 20 Litros"
    E navegar até a categoria "Embarcações" e adicionar o produto "TECHLUB NAUTICO 2T"
    Então o contador do carrinho deve exibir o total acumulado de "3" itens
    Quando o usuário acessar o carrinho de compras
    Então cada um dos 3 lubrificantes deve ser exibido em acordeões independentes
    Quando o usuário incrementar a quantidade do produto "TECHLUB DIESEL TURBO 15W-40" para "2" unidades
    Então o subtotal de lubrificantes deve ser recalculado automaticamente
    Quando clicar no botão "Continuar" para prosseguir ao pagamento
    E confirmar os dados de entrega CIF e a condição de pagamento
    E clicar no botão "Finalizar pedido"
    Então o pedido consolidado deve ser confirmado com sucesso
    E o protocolo gerado deve listar todos os 3 produtos com suas respectivas quantidades

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-4003
  # Resumo: [Sofist] [C] [TechLub Web & Mobile - Checkout Híbrido] - Concluir pedido conjunto de Combustíveis Claros e Lubrificantes
  # Prioridade: High
  # Test Type: Cucumber
  # Pré-Condição: Usuário com acesso simultâneo a pedidos de combustíveis e lubrificantes
  # Pasta Xray: /B2B/Lubrificantes/Checkout/Hibrido
  # =========================================================================
  @web @mobile @checkout @hibrido @multimodal
  Cenário: [Sofist] [C] [TechLub Web & Mobile - Checkout Híbrido] - Concluir pedido conjunto de Combustíveis Claros e Lubrificantes
    Dado que o usuário seleciona 5.000 litros de "Óleo Diesel B S10" na seção "Preços do dia"
    E adiciona o lubrificante "TECHLUB SYNTH 5W-30" pelo atalho rápido
    Quando o usuário acessar o carrinho de compras
    Então o carrinho deve apresentar a segregação em dois blocos distintos:
      | Bloco                | Característica                                                 |
      | Combustíveis Claros  | Data de entrega desejada e opção de recebimento antecipado      |
      | Lubrificantes        | Acordeão de produtos com regra de preço comercial específica   |
    Quando o usuário definir a data de entrega para os combustíveis
    E clicar no botão "Continuar"
    E confirmar o fechamento do pedido conjunto
    Então o sistema deve processar o pedido multimodal com sucesso gerando os protocolos unificados de entrega

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-4004
  # Resumo: [Sofist] [R] [TechLub Web & Mobile - Carrinho] - Remover item do carrinho e concluir compra com produtos remanescentes
  # Prioridade: Medium
  # Test Type: Cucumber
  # Pré-Condição: Carrinho contendo 2 produtos de lubrificantes adicionados
  # Pasta Xray: /B2B/Lubrificantes/Checkout/RemocaoItem
  # =========================================================================
  @regressao @carrinho @remocao_item
  Cenário: [Sofist] [R] [TechLub Web & Mobile - Carrinho] - Remover item do carrinho e concluir compra com produtos remanescentes
    Dado que o usuário possui os produtos "TECHLUB SYNTH 5W-30" e "TECHLUB DIESEL TURBO 15W-40" no carrinho
    Quando clicar no ícone de lixeira para remover o produto "TECHLUB DIESEL TURBO 15W-40"
    E confirmar a exclusão no diálogo de confirmação
    Então o item excluído deve desaparecer da lista do carrinho
    E o contador do carrinho deve ser atualizado para "1" item
    Quando o usuário clicar em "Continuar" e finalizar o pedido
    Então o protocolo final deve conter estritamente o item remanescente "TECHLUB SYNTH 5W-30"
