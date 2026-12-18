111# language: pt
@TESTOPS @B2B @Lubrificantes @Catalogo @Pedidos
Funcionalidade: Jornada de Catálogo, Filtros e Pedidos de Lubrificantes (TechLub B2B)
  Como um cliente ou revendedor da EnergyCorp B2B
  Quero navegar pelo catálogo de lubrificantes, filtrar por categorias até o nível N4, consultar detalhes técnicos e adicionar produtos ao pedido
  Para compor pedidos consolidados de lubrificantes (com ou sem combustíveis) com regras comerciais e modalidades de entrega corretas

  Contexto:
    Dado que o usuário está autenticado na plataforma B2B da EnergyCorp
    E selecionou o posto ou cliente "50001 - POSTO EXEMPLO LOREM IPSUM"
    E a modalidade de entrega está definida como "CIF" com base "BASE CENTRAL (Padrão)"

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-2001
  # Resumo: [Sofist] [C] [TechLub Web & Mobile - Home & Atalho] - Acessar catálogo completo através do card de atalho na Home
  # Prioridade: Highest
  # Test Type: Cucumber
  # Pré-Condição: Usuário autenticado na tela inicial com card de atalho de lubrificantes visível
  # Pasta Xray: /B2B/Lubrificantes/HomeAtalho
  # =========================================================================
  @web @mobile @home @smoke
  Cenário: [Sofist] [C] [TechLub Web & Mobile - Home & Atalho] - Acessar catálogo completo através do card de atalho na Home
    Quando o usuário visualizar a seção "Lubrificantes" na página inicial
    E clicar no botão "Acessar catálogo completo"
    Então deve ser direcionado para a tela de catálogo de lubrificantes
    E o cabeçalho deve exibir o recebedor, canal de distribuição e a base "BASE CENTRAL (Padrão)"
    E deve ser exibida a mensagem contextual "A base pode precisar de validação para lubrificantes"

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-2002
  # Resumo: [Sofist] [C] [TechLub Web & Mobile - Destaques TOP] - Visualizar e interagir com blocos de TOPs por segmento e região
  # Prioridade: High
  # Test Type: Cucumber
  # Pré-Condição: Cliente elegível com regras de segmento e região ativas
  # Pasta Xray: /B2B/Lubrificantes/DestaquesTOP
  # =========================================================================
  @web @mobile @destaques @top
  Cenário: [Sofist] [C] [TechLub Web & Mobile - Destaques TOP] - Visualizar e interagir com blocos de TOPs por segmento e região
    Dado que o usuário está no catálogo geral de lubrificantes
    Quando os blocos de recomendação forem carregados
    Então deve visualizar o bloco "TOP Lubrificantes por segmento" com produtos recomendados
    E deve visualizar o bloco "TOP Lubrificantes na sua região" com itens de alta saída local
    Quando o usuário clicar em "Ver todos >" no bloco "TOP Lubrificantes por segmento"
    Então deve abrir a listagem completa de destaques do segmento
    E a listagem deve conter paginação numérica evitando scroll infinito

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-2003
  # Resumo: [Sofist] [C] [TechLub Web & Mobile - Filtros & N4] - Filtrar lubrificantes por categoria N3 com desdobramento para subcategoria N4
  # Prioridade: Highest
  # Test Type: Cucumber
  # Pré-Condição: Catálogo carregado com categorias ativas (Automotivos, Embarcações, Ferroviários)
  # Pasta Xray: /B2B/Lubrificantes/FiltrosCategorias
  # =========================================================================
  @web @mobile @categorias @nivel_n4
  Cenário: [Sofist] [C] [TechLub Web & Mobile - Filtros & N4] - Filtrar lubrificantes por categoria N3 com desdobramento para subcategoria N4
    Dado que o usuário está no catálogo de lubrificantes
    Quando scrollar até a seção de categorias "Automotivos"
    E selecionar a pílula de categoria N3 "Veículos pesados (diesel)"
    Então o sistema deve exibir o menu seletor de refinamento de nível N4 antes dos produtos
    Quando o usuário selecionar a subcategoria N4 "Subcategoria N4 - 2"
    Então a grade de produtos deve ser atualizada exibindo apenas os lubrificantes correspondentes
    E o campo de busca com os botões "Ordenar" e "Categorias" deve permanecer fixo no topo da tela

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-2004
  # Resumo: [Sofist] [C] [TechLub Web & Mobile - Detalhes do Produto] - Abrir modal de detalhes técnicos com ampliação de imagem
  # Prioridade: High
  # Test Type: Cucumber
  # Pré-Condição: Produto "TECHLUB SYNTH 5W-30" visível no catálogo
  # Pasta Xray: /B2B/Lubrificantes/DetalhesProduto
  # =========================================================================
  @web @mobile @detalhes_produto @modal
  Cenário: [Sofist] [C] [TechLub Web & Mobile - Detalhes do Produto] - Abrir modal de detalhes técnicos com ampliação de imagem
    Dado que o usuário localizou o produto "TECHLUB SYNTH 5W-30" no catálogo
    Quando clicar no link "Ver detalhes" do card do produto
    Então o sistema deve abrir um modal com imagem ampliada e ficha técnica completa
    E deve exibir as especificações de viscosidade, tipo de embalagem "Tambor 200 Litros" e categorias aplicáveis
    E o modal deve permitir scroll interno caso o conteúdo ultrapasse a área visível da tela
    Quando o usuário clicar no botão de fechar do modal
    Então o modal deve ser encerrado retornando à posição original do catálogo

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-2005
  # Resumo: [Sofist] [C] [TechLub Web & Mobile - Carrinho Multimodal] - Adicionar lubrificante ao pedido e validar regra comercial de preço e acordeão
  # Prioridade: Highest
  # Test Type: Cucumber
  # Pré-Condição: Usuário com produto "TECHLUB SYNTH 5W-30" visível no catálogo
  # Pasta Xray: /B2B/Lubrificantes/Carrinho
  # =========================================================================
  @web @mobile @carrinho @regra_preco
  Cenário: [Sofist] [C] [TechLub Web & Mobile - Carrinho Multimodal] - Adicionar lubrificante ao pedido e validar regra comercial de preço e acordeão
    Dado que o usuário localizou o produto "TECHLUB SYNTH 5W-30" embalagem "Tambor 200 Litros"
    Quando clicar no botão "+" para adicionar o produto
    Então o botão deve mudar para o estado "Na lista" com ícone de confirmação
    E o contador do carrinho no cabeçalho deve ser incrementado
    Quando o usuário clicar no ícone do carrinho
    Então deve visualizar o carrinho com os blocos segregados por base e modalidade
    E o lubrificante com preço deve ser exibido em formato de acordeão retrátil
    E a unidade de precificação deve exibir estritamente a regra comercial aplicável ao item
    E deve ser exibida a mensagem de confirmação comercial para disponibilidade do lote

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-2006
  # Resumo: [Sofist] [R] [TechLub Web & Mobile - Paginação] - Validar navegação paginada no catálogo de lubrificantes
  # Prioridade: Medium
  # Test Type: Cucumber
  # Pré-Condição: Catálogo contendo mais de 20 produtos cadastrados
  # Pasta Xray: /B2B/Lubrificantes/Navegacao
  # =========================================================================
  @regressao @paginacao
  Cenário: [Sofist] [R] [TechLub Web & Mobile - Paginação] - Validar navegação paginada no catálogo de lubrificantes
    Dado que o usuário está navegando no catálogo de lubrificantes
    Quando scrollar até o final da lista de produtos da categoria ativa
    Então deve visualizar os controles de paginação contendo primeira página, página anterior, números e próxima página
    Quando clicar no botão de página "2"
    Então o catálogo deve carregar a segunda página de produtos sem recarregar a tela inteira
    E os produtos exibidos devem ser diferentes dos itens da primeira página
