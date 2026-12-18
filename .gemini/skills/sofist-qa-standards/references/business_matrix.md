# Matriz de Negócios e Jornadas Web & Mobile (TestOps QA / FleetLub Logistics B2B)

Este documento centraliza a matriz de cobertura obrigatória para a escrita e auditoria de casos de teste no portal B2B, e-commerce e canais digitais Web e Mobile de Lubrificantes da FleetLog.

---

## 1. Contextos de Negócio e Jornadas

### 1.1. Portal e Canais B2B — Programação Logística de Lubrificantes (Web & Mobile)
Plataforma corporativa responsiva e espelhada (o que é feito no Web reflete instantaneamente no Mobile):

1. **Programação FOB (*Free on Board*):**
   * O cliente (posto, transportadora ou indústria) agenda a retirada dos lubrificantes diretamente na fábrica ou centro de distribuição (CD) da FleetLog.
   * Seleção de motorista, placa do caminhão/veículo de transporte, data e janela horária de carregamento.
   * Sub-fluxos: *Minhas programações* e *Criar nova*.

2. **CIF de Lubrificantes (*Cost, Insurance and Freight*):**
   * A FleetLog é responsável pelo frete, transporte e seguro até a entrega no endereço do cliente.
   * Seleção dos tipos e volumes de lubrificantes encomendados.
   * Definição do endereço de entrega cadastrado, restrições de recebimento e janela de agendamento.
   * Rastreamento da programação em *Entregas* e *Pedidos*.

3. **CIF Tradicional:**
   * Programação de entrega padrão para produtos e serviços convencionais.

4. **Congêneres:**
   * Operações e retiradas compartilhadas entre distribuidoras e agentes congêneres de mercado.
   * Validação de autorização de carregamento e cotas acordadas.

5. **Transferência de Lubrificantes:**
   * Movimentação interna de estoques entre filiais, bases e depósitos logísticos da FleetLog.

6. **Paridade Cross-Platform (Espelhamento Web <-> Mobile):**
   * **Consistência de Estado:** Criar uma programação no Web (Desktop) deve torná-la imediatamente visível no app Mobile (e vice-versa).
   * **Edição Concorrente:** Bloqueio e atualização em tempo real de pedidos em andamento.
   * **Navegação Adaptativa:** No Desktop via menu lateral verde (*Navegue por: Programação -> CIF de Lubrificantes*); no Mobile via tela de listagem de serviços e barra inferior (*Início, Comprar, Pedidos, Entregas, Menu*).

---

### 1.2. Catálogo de Lubrificantes e Tipos de Embalagem
* **Linhas de Produto FleetLog / FleetLub:**
  * **Automotivos Leves:** FleetLub Supera (100% sintético), FleetLub Valora, FleetLub Tecno (semissintético), FleetLub Essencial (mineral).
  * **Pesados e Frotas:** FleetLub Top Turbo (Diesel pesado), FleetLub Avante.
  * **Industriais e Marítimos:** Óleos hidráulicos, turbinas, engrenagens industriais e compressores.
  * **Moto:** FleetLub Moto 4T.
* **Tipos de Embalagens / Apresentações:**
  * **Granel:** Caminhão-tanque com medição volumétrica.
  * **Tambores (200 Litros):** Para indústrias, frotistas e postos com alto giro.
  * **Baldes (20 Litros):** Para oficinas e pequenos negócios.
  * **Caixas (Frascos de 1L ou 4L):** Varejo e fracionado.

---

### 1.3. Busca por Veículo e Agendamento FleetLub (Varejo)
1. **Recomendação por Placa do Veículo:** Consulta Mercosul e tradicional com validação SAE (0W-20, 5W-30, etc.), API (SP, SN) e ACEA.
2. **Agendamento em Centro FleetLub:** Escolha de data/horário e Checklist de Cortesia de 18 Itens.
3. **E-commerce & Checkout:** Cupons de desconto, frete por CEP e pagamentos (Cartão de Crédito, Pix e Boleto).

---

## 2. Diretrizes de Cobertura de Cenários (Padrão TestOps QA)

### Caminhos Funcionais (`[C]`):
* Criação de programação CIF de Lubrificantes com sucesso no Web e validação de exibição na aba *Pedidos/Entregas* no Mobile.
* Agendamento de retirada FOB com motorista e veículo homologados.
* Consulta e validação de status de programação de congêneres e transferência interna.

### Regressões e Exceções (`[R]`):
* Cancelamento de programação no Mobile refletindo como "Cancelada" no Web.
* Tentativa de agendamento CIF fora da janela de entrega permitida para a rota/região.
* Volume solicitado incompatível com a modalidade de transporte (ex: granel acima da capacidade do tanque).
* Falha de conectividade ou timeout de atualização de dados entre canais.
* Validação de campos obrigatórios (tipo de produto, quantidade, data de retirada/entrega).
