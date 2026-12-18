# language: pt
@TESTOPS @B2B @Lubrificantes @RegrasNegocio @FluxosAvancados @EdgeCases
Funcionalidade: Validação Completa de Fluxos Avançados, Regras de Negócio e Casos de Borda de Lubrificantes (TechLub B2B)
  Como um analista de qualidade (QA) sênior e especialista de produto
  Quero validar todos os fluxos complementares, regras de negócio do Figma, comportamentos de busca, ordenação, base de atendimento e estados vazios
  Para garantir cobertura integral de testes e mitigação total de riscos operacionais no e-commerce B2B de Lubrificantes

  Contexto:
    Dado que o usuário está autenticado na plataforma B2B da EnergyCorp
    E o posto ou cliente "50001 - POSTO EXEMPLO LOREM IPSUM" está selecionado

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-5001
  # Resumo: [Sofist] [C] [TechLub Web & Mobile - Base Atendimento] - Validar alteração de base e mensagem contextual de compatibilidade para lubrificantes
  # Prioridade: Highest
  # Test Type: Cucumber
  # Pré-Condição: Usuário no catálogo com base inicial "BASE CENTRAL (Padrão)"
  # Pasta Xray: /B2B/Lubrificantes/ContextoPedido/Base
  # =========================================================================
  @web @mobile @contexto @base_atendimento
  Cenário: [Sofist] [C] [TechLub Web & Mobile - Base Atendimento] - Validar alteração de base e mensagem contextual de compatibilidade para lubrificantes
    Dado que o usuário está no catálogo geral de lubrificantes
    Quando o usuário visualizar a barra de contexto com a base atual "BASE CENTRAL (Padrão)"
    E clicar sobre o seletor de "Base"
    E selecionar a base alternativa "BASE REGIONAL 02"
    Então o sistema deve recarregar a grade de produtos correspondente à nova base
    E deve atualizar a mensagem contextual alertando sobre a disponibilidade local de lubrificantes
    E os preços exibidos nos cards devem refletir a tabela comercial vigente na base selecionada

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-5002
  # Resumo: [Sofist] [R] [TechLub Web & Mobile - Busca] - Validar busca por termo existente e exibição de empty state para busca sem resultados
  # Prioridade: High
  # Test Type: Cucumber
  # Pré-Condição: Catálogo geral de lubrificantes carregado
  # Pasta Xray: /B2B/Lubrificantes/Busca
  # =========================================================================
  @web @mobile @busca @empty_state
  Cenário: [Sofist] [R] [TechLub Web & Mobile - Busca] - Validar busca por termo existente e exibição de empty state para busca sem resultados
    Dado que o usuário está no catálogo geral de lubrificantes
    Quando preencher o campo de busca com "Tecno 5W-30"
    Então a listagem deve filtrar instantaneamente exibindo apenas os lubrificantes da linha "TECHLUB SYNTH 5W-30"
    Quando o usuário limpar o campo e digitar um termo inexistente "ProdutoInexistenteXyz999"
    Então o sistema deve exibir a tela de estado vazio (empty state) informando "Nenhum lubrificante encontrado"
    E deve exibir a sugestão para verificar a grafia ou navegar pelas categorias
    E deve apresentar o botão "Limpar busca" para restaurar a listagem completa

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-5003
  # Resumo: [Sofist] [C] [TechLub Web & Mobile - Ordenação] - Ordenar catálogo por menor preço, maior preço e mais vendidos via modal
  # Prioridade: High
  # Test Type: Cucumber
  # Pré-Condição: Catálogo exibindo múltiplos produtos com preços variados
  # Pasta Xray: /B2B/Lubrificantes/Ordenacao
  # =========================================================================
  @web @mobile @ordenacao @filtros
  Cenário: [Sofist] [C] [TechLub Web & Mobile - Ordenação] - Ordenar catálogo por menor preço, maior preço e mais vendidos via modal
    Dado que o usuário está no catálogo geral de lubrificantes
    Quando clicar no botão "[⇅ Ordenar]"
    Então deve abrir a janela modal ou bottom sheet contendo as opções de ordenação:
      | Opção de Ordenação    |
      | Mais Vendidos         |
      | Menor Preço           |
      | Maior Preço           |
      | Nome A-Z              |
    Quando o usuário selecionar a opção "Menor Preço"
    E confirmar a ordenação
    Então o catálogo deve reorganizar os cards de produtos exibindo o menor valor unitário na primeira posição

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-5004
  # Resumo: [Sofist] [C] [TechLub Web & Mobile - Categorias Modal] - Navegar pela árvore completa de categorias via modal/bottom sheet
  # Prioridade: Medium
  # Test Type: Cucumber
  # Pré-Condição: Usuário visualizando a barra de navegação no catálogo
  # Pasta Xray: /B2B/Lubrificantes/CategoriasArvore
  # =========================================================================
  @web @mobile @categorias @arvore_categorias
  Cenário: [Sofist] [C] [TechLub Web & Mobile - Categorias Modal] - Navegar pela árvore completa de categorias via modal/bottom sheet
    Dado que o usuário está navegando no catálogo
    Quando clicar no botão "[📑 Categorias]"
    Então deve abrir a visualização em árvore estruturada com todas as categorias principais:
      | Categoria     |
      | Automotivos   |
      | Embarcações   |
      | Ferroviários  |
      | Industriais   |
    Quando o usuário selecionar a categoria "Embarcações" e a subcategoria "Motor 2 tempos"
    Então o modal deve fechar automaticamente direcionando a listagem para os produtos náuticos de 2 tempos

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-5005
  # Resumo: [Sofist] [R] [TechLub Web & Mobile - Detalhes do Produto] - Validar especificações técnicas completas, categorias vinculadas e scroll
  # Prioridade: High
  # Test Type: Cucumber
  # Pré-Condição: Produto "TECHLUB SYNTH 5W-30" presente na grade
  # Pasta Xray: /B2B/Lubrificantes/DetalhesProduto
  # =========================================================================
  @web @mobile @detalhes @ficha_tecnica
  Cenário: [Sofist] [R] [TechLub Web & Mobile - Detalhes do Produto] - Validar especificações técnicas completas, categorias vinculadas e scroll
    Dado que o usuário abre o modal de "Ver detalhes" do produto "TECHLUB SYNTH 5W-30"
    Então o modal deve apresentar a ficha técnica com:
      | Campo                      | Valor Esperado                |
      | Grau de Viscosidade SAE    | 5W-30                         |
      | Tipo de Embalagem          | Tambor 200 Litros             |
      | Nível de Desempenho API    | API SP / ILSAC GF-6           |
      | Categoria Principal        | Automotivos                   |
    E a imagem do produto deve possuir funcionalidade de zoom e ampliação
    E se a descrição técnica for extensa, deve permitir scroll interno suave sem mover a página de fundo

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-5006
  # Resumo: [Sofist] [R] [TechLub Web & Mobile - Paginação] - Validar desabilitação de controles de navegação nos extremos da lista
  # Prioridade: Medium
  # Test Type: Cucumber
  # Pré-Condição: Catálogo com 3 páginas de produtos
  # Pasta Xray: /B2B/Lubrificantes/Paginacao/Extremos
  # =========================================================================
  @regressao @paginacao @estados_botoes
  Cenário: [Sofist] [R] [TechLub Web & Mobile - Paginação] - Validar desabilitação de controles de navegação nos extremos da lista
    Dado que o usuário está na primeira página ("1") do catálogo de lubrificantes
    Então os botões de primeira página "|<" e página anterior "<" devem estar desabilitados
    E o botão de página atual "1" deve exibir o estado ativo selecionado
    E os botões de próxima página ">" e última página ">|" devem estar habilitados
    Quando o usuário navegar até a última página ("3")
    Então os botões de próxima página ">" e última página ">|" devem passar para o estado desabilitado
    E os botões de primeira página "|<" e anterior "<" devem estar habilitados

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-5007
  # Resumo: [Sofist] [R] [TechLub Web & Mobile - Carrinho Vazio] - Validar empty state do carrinho e redirecionamento para o catálogo
  # Prioridade: Medium
  # Test Type: Cucumber
  # Pré-Condição: Usuário sem itens no carrinho de compras
  # Pasta Xray: /B2B/Lubrificantes/Carrinho/EmptyState
  # =========================================================================
  @regressao @carrinho @empty_state
  Cenário: [Sofist] [R] [TechLub Web & Mobile - Carrinho Vazio] - Validar empty state do carrinho e redirecionamento para o catálogo
    Dado que o usuário acessa o carrinho de compras sem nenhum produto adicionado
    Então deve visualizar a tela de carrinho vazio com a mensagem "Seu carrinho está vazio"
    E o badge numérico no ícone de carrinho não deve ser exibido
    E deve ser apresentado o botão de chamada para ação "Explorar catálogo de lubrificantes"
    Quando o usuário clicar em "Explorar catálogo de lubrificantes"
    Então deve ser redirecionado diretamente para o catálogo completo de lubrificantes

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-5008
  # Resumo: [Sofist] [C] [TechLub Web & Mobile - Modalidade FOB] - Validar compra com modalidade de retirada FOB e agendamento de veículo
  # Prioridade: High
  # Test Type: Cucumber
  # Pré-Condição: Cliente com modalidade de entrega alterada para FOB (Retirada)
  # Pasta Xray: /B2B/Lubrificantes/Checkout/FOB
  # =========================================================================
  @web @mobile @checkout @fob @retirada
  Cenário: [Sofist] [C] [TechLub Web & Mobile - Modalidade FOB] - Validar compra com modalidade de retirada FOB e agendamento de veículo
    Dado que o usuário configura a modalidade de recebimento como "FOB (Retirada na Base)"
    E adiciona o lubrificante "TECHLUB SYNTH 5W-30" ao carrinho
    Quando acessar o carrinho de compras
    Então o bloco de Lubrificantes deve indicar "FOB - Retirada em BASE CENTRAL (Padrão)"
    E deve exibir a data e horário agendados para retirada do produto pelo transportador
    Quando o usuário avançar para a finalização do pedido
    Então o protocolo gerado deve especificar a modalidade FOB com as instruções de carregamento na base
