# language: pt
@TESTOPS @B2B @Lubrificantes @Layout @DesignSystem @UI
Funcionalidade: Validação de Layout, Design System, Cores e Estados Visuais de Lubrificantes (TechLub B2B)
  Como um analista de qualidade (QA) e guardião da experiência do usuário (UX/UI)
  Quero validar a estrutura visual, tipografia, paleta de cores corporativa, hierarquia de componentes e estados interativos
  Para garantir que a interface implementada siga rigorosamente as diretrizes do Figma, garantindo acessibilidade, consistência visual e paridade entre Web e Mobile

  Contexto:
    Dado que o usuário está na plataforma B2B da EnergyCorp com o cliente "50001 - POSTO EXEMPLO LOREM IPSUM" selecionado

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-3001
  # Resumo: [Sofist] [R] [TechLub Web & Mobile - Layout Home] - Validar estrutura visual, tipografia e estados dos botões no card de Lubrificantes na Home
  # Prioridade: High
  # Test Type: Cucumber
  # Pré-Condição: Tela inicial carregada com a seção de Preços do Dia e Lubrificantes
  # Pasta Xray: /B2B/Lubrificantes/Layout/Home
  # =========================================================================
  @web @mobile @layout @home @design_tokens
  Cenário: [Sofist] [R] [TechLub Web & Mobile - Layout Home] - Validar estrutura visual, tipografia e estados dos botões no card de Lubrificantes na Home
    Dado que o usuário visualiza a seção "Lubrificantes" na página inicial
    Então o card principal deve possuir fundo branco, bordas arredondadas e sombra suave de elevação
    E o título "Lubrificantes" deve estar com peso tipográfico em negrito
    E o subtítulo "Produtos mais recorrentes no seu segmento. Veja todos no catálogo completo." deve possuir cor de texto cinza secundária
    E o botão CTA "Acessar catálogo completo" deve possuir fundo verde corporativo EnergyCorp e texto centralizado em branco
    Quando um produto estiver no estado inicial de adição
    Então o botão "+" deve exibir fundo verde escuro com ícone de cruz branco
    Quando o produto for adicionado ao pedido
    Então o botão deve alternar para o estado ativo "Na lista" com ícone de confirmação "✓" e borda diferenciada

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-3002
  # Resumo: [Sofist] [R] [TechLub Web & Mobile - Layout TOPs] - Validar contraste, paleta de cores creme e cards de destaque TOPs
  # Prioridade: Medium
  # Test Type: Cucumber
  # Pré-Condição: Catálogo de lubrificantes carregado com blocos TOP ativos
  # Pasta Xray: /B2B/Lubrificantes/Layout/Destaques
  # =========================================================================
  @web @mobile @layout @cores @destaques_top
  Cenário: [Sofist] [R] [TechLub Web & Mobile - Layout TOPs] - Validar contraste, paleta de cores creme e cards de destaque TOPs
    Dado que o usuário acessa o catálogo geral de lubrificantes
    Quando os blocos "TOP Lubrificantes por segmento" e "TOP Lubrificantes na sua região" forem exibidos
    Então o container dos blocos TOP deve apresentar fundo em tom creme suave e borda amarelada sutil
    E os títulos dos blocos TOP devem utilizar a cor verde oliva escuro mantendo contraste de acessibilidade
    E o link de ação "Ver todos >" deve estar alinhado à direita ou abaixo dos cards na cor verde de destaque
    E o card de alerta contextual deve apresentar fundo suave azul/violeta claro com ícone informativo "ⓘ"

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-3003
  # Resumo: [Sofist] [R] [TechLub Web & Mobile - Layout Barra Sticky] - Validar comportamento fixo sticky da barra de busca e botões
  # Prioridade: High
  # Test Type: Cucumber
  # Pré-Condição: Catálogo com múltiplos produtos permitindo rolagem vertical
  # Pasta Xray: /B2B/Lubrificantes/Layout/StickyNav
  # =========================================================================
  @web @mobile @layout @sticky @navegacao
  Cenário: [Sofist] [R] [TechLub Web & Mobile - Layout Barra Sticky] - Validar comportamento fixo sticky da barra de busca e botões
    Dado que o usuário está no topo do catálogo de lubrificantes
    Quando o usuário rolar a página verticalmente para além dos blocos de destaque TOP
    Então o conjunto formado pelo campo de busca e os botões "Ordenar" e "Categorias" deve fixar no topo da viewport
    E deve aplicar a propriedade CSS "position: sticky" com índice de sobreposição "z-index" superior aos produtos da lista
    E o campo de busca deve exibir cantos arredondados, ícone de lupa e o texto de placeholder "Buscar em todos os lubrificantes"
    E os botões "Ordenar" e "Categorias" devem exibir fundo verde escuro e texto em branco com seus respectivos ícones visuais

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-3004
  # Resumo: [Sofist] [R] [TechLub Web & Mobile - Layout Categorias & N4] - Validar estados visuais de pílulas e menu seletor N4
  # Prioridade: Medium
  # Test Type: Cucumber
  # Pré-Condição: Categoria "Automotivos" selecionada no catálogo
  # Pasta Xray: /B2B/Lubrificantes/Layout/Categorias
  # =========================================================================
  @web @mobile @layout @pills @nivel_n4
  Cenário: [Sofist] [R] [TechLub Web & Mobile - Layout Categorias & N4] - Validar estados visuais de pílulas e menu seletor N4
    Dado que o usuário visualiza o menu horizontal de categorias
    Então a pílula de categoria ativa deve exibir fundo verde escuro com texto em branco
    E as pílulas inativas devem exibir fundo cinza claro com texto em tom neutro escuro
    Quando o usuário clicar na pílula N3 "Veículos pesados (diesel)"
    Então o seletor dropdown de nível N4 deve aparecer entre o menu de categorias e os cards de produtos
    E o seletor N4 deve possuir formato de dropdown com indicador visual de chevron para baixo "v"
    E a opção selecionada dentro do dropdown deve exibir um checkmark verde ao lado do nome

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-3005
  # Resumo: [Sofist] [R] [TechLub Web & Mobile - Layout Card Produto] - Validar alinhamento visual, imagem, tipografia e regra comercial de preço
  # Prioridade: High
  # Test Type: Cucumber
  # Pré-Condição: Card de produto "TECHLUB SYNTH 5W-30" visível no catálogo
  # Pasta Xray: /B2B/Lubrificantes/Layout/CardProduto
  # =========================================================================
  @web @mobile @layout @card_produto @tipografia
  Cenário: [Sofist] [R] [TechLub Web & Mobile - Layout Card Produto] - Validar alinhamento visual, imagem, tipografia e regra comercial de preço
    Dado que o usuário visualiza os cards de produtos na grade do catálogo
    Então cada card de produto deve exibir à esquerda a imagem da embalagem proporcional e nítida
    E o nome do produto deve ser exibido em negrito com quebra de linha harmoniosa
    E as informações secundárias "Base", "Cód." e tipo de embalagem devem utilizar tipografia em tamanho reduzido e cor cinza
    E o valor em moeda deve ser exibido no formato brasileiro "R$ XX.XXX,XX" alinhado à direita
    E o texto explicativo da regra comercial de unidade deve ser exibido diretamente abaixo do valor em corpo de texto menor
    E deve haver um link de ação discreto "Ver detalhes" posicionado na parte inferior do card

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-3006
  # Resumo: [Sofist] [R] [TechLub Web & Mobile - Layout Modal Detalhes] - Validar backdrop escuro, modal responsivo e botão fechar
  # Prioridade: Medium
  # Test Type: Cucumber
  # Pré-Condição: Usuário com link "Ver detalhes" visível no card de produto
  # Pasta Xray: /B2B/Lubrificantes/Layout/ModalDetalhes
  # =========================================================================
  @web @mobile @layout @modal @backdrop
  Cenário: [Sofist] [R] [TechLub Web & Mobile - Layout Modal Detalhes] - Validar backdrop escuro, modal responsivo e botão fechar
    Dado que o usuário clica em "Ver detalhes" no produto "TECHLUB SYNTH 5W-30"
    Então deve ser renderizado um backdrop semitransparente escurecido cobrindo toda a área de fundo
    E a janela modal deve estar centralizada horizontal e verticalmente na tela Desktop ou exibida como Bottom Sheet no Mobile
    E o modal deve exibir no canto superior direito o botão de fechar claramente clicável
    E a imagem do produto deve ser apresentada em alta resolução com proporção mantida
    E a tabela de especificações técnicas deve possuir linhas com divisores horizontais discretos
    E deve permitir scroll interno com barra de rolagem estilizada caso a descrição ultrapasse a altura útil da janela

  # =========================================================================
  # FICHA TÉCNICA DO CASO DE TESTE
  # ID História: TESTOPS-3007
  # Resumo: [Sofist] [R] [TechLub Web & Mobile - Layout Carrinho & Acordeão] - Validar segregação visual e acordeão retrátil no checkout
  # Prioridade: High
  # Test Type: Cucumber
  # Pré-Condição: Carrinho contendo produtos de Combustíveis Claros e Lubrificantes
  # Pasta Xray: /B2B/Lubrificantes/Layout/Carrinho
  # =========================================================================
  @web @mobile @layout @carrinho @acordeon
  Cenário: [Sofist] [R] [TechLub Web & Mobile - Layout Carrinho & Acordeão] - Validar segregação visual e acordeão retrátil no checkout
    Dado que o usuário acessa a tela de Carrinho de Compras
    Então a tela deve exibir blocos visuais claramente segregados para "Combustíveis Claros" e "Lubrificantes"
    E o cabeçalho do bloco de combustíveis deve apresentar fundo verde escuro com título em branco
    E o bloco de Lubrificantes deve apresentar o alerta de alinhamento com a equipe comercial em destaque
    E os itens de lubrificantes com preço devem estar estruturados dentro de um componente de acordeão retrátil
    E cada linha do acordeão deve exibir botão de lixeira para exclusão e ícone indicador de recolher/expandir "^"
    E a unidade de precificação deve obedecer à regra comercial da embalagem sem assumir "por litro" por padrão
