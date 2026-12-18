# Templates e Classificações Técnicas de Bugs Web (Padrão TestOps QA)

Este documento define o formato visual estrito e as categorias técnicas obrigatórias para abertura de Bugs na plataforma Web (FleetLub).

---

## 1. Classificações Técnicas Homologadas

Ao classificar qualquer bug, utilize OBRIGATORIAMENTE uma das categorias abaixo:

| Classificação Técnica | Descrição / Quando Utilizar |
| :--- | :--- |
| **Carregamento** | Páginas travadas em loading infinito, skeleton infinito ou spinners que não finalizam. |
| **Compatibilidade** | Problemas específicos de navegadores (Chrome, Edge, Firefox, Safari) ou renderização cross-browser. |
| **Conectividade** | Erros de queda de conexão, falhas de WebSocket ou comportamento ao perder sinal de rede. |
| **Desempenho** | Lentidão de renderização, alto consumo de memória, travamento de thread principal ou Web Vitals degradados. |
| **Funcionalidade** | Comportamento que viola a regra de negócio esperada ou botões/links inoperantes. |
| **Inconsistência** | Dados divergentes entre abas/telas, cálculos incorretos de preços/descontos ou estoques desatualizados. |
| **Integração** | Falhas de comunicação com APIs de placas (Senatran), gateways de pagamento (Pix/Cartão) ou serviços de mapa. |
| **Layout** | Quebra de grid CSS, textos sobrepostos, desalinhamento em 1920x1080 ou quebra em resoluções menores. |
| **Internacionalização** | Textos em inglês/espanhol indevidos, formatação errada de moedas (R$) ou datas (DD/MM/AAAA). |
| **Notificações** | Falha no disparo de toasts, modais de alerta ou e-mails de confirmação de agendamento. |
| **Ortografia** | Erros gramaticais, termos técnicos de lubrificantes incorretos ou rótulos trocados. |
| **Segurança** | Exposição de dados de veículos/clientes, vulnerabilidades XSS, campos de senha expostos. |
| **Usabilidade** | Fluxos confusos de agendamento, ausência de feedback de clique ou formulários sem autofocus. |
| **Validação** | Falha na validação de inputs (Placa inválida aceita, CPF sem dígitos verificadores, campos vazios). |
| **Permissões** | Problemas de autenticação, expiração precoce de sessão JWT ou acesso a rotas restritas. |
| **Instalação / Build** | Falha de carregamento de bundles JavaScript, assets 404 (CSS/imagens) ou quebra de deploy. |
| **Crash / Quebra** | Erros não tratados (Uncaught TypeError, tela branca React/Vue, HTTP 500 fatal). |

---

## 2. Template Obrigatório de Saída Web (Markdown)

```markdown
[TestOps QA][Classificação Técnica]: [Breve descrição do erro na Web]

RESULTADO ESPERADO

* [Descrever o comportamento correto esperado baseado no BDD, cenário Gherkin ou lógica de negócio]

CENÁRIO ATUAL

* O quê, qual o problema: [Resumo técnico do erro encontrado]
* Onde o problema acontece: [URL, rota ou componente específico da página afetado]
* Quando, qual a ação realizada: [Qual ação do usuário ou gatilho técnico que disparou o erro]

CLASSIFICAÇÃO

* Tipo de Bug: [Inserir Classificação Técnica aqui]
* Descrição da Categoria: [Explicação curta baseada no tipo de bug selecionado]

MASSA UTILIZADA

* URL: [URL completa da página testada]
* Dados de Entrada: [Placa do veículo, viscosidade/produto selecionado, CEP ou dados informados]
* Ambiente: [HML / Prod / Dev]
* Usuário / Perfil: [Usuário logado ou visitante anônimo]

PASSOS PARA REPRODUÇÃO DO BUG

1. [Acessar a página ...]
2. [Preencher o campo ...]
3. [Clicar no botão ...]
4. [Observar o comportamento ...]

DADOS DO NAVEGADOR E AMBIENTE WEB

* URL / Rota: [https://...]
* Navegador: Google Chrome 131.0.6778.86 (Official Build) (64-bit)
* Resolução da Tela: 1920x1080 pixel (Desktop Full HD)
* Sistema Operacional: Windows 11 Pro - versão 23H2
* Console / Network Status: [Erros exibidos no console DevTools ou status HTTP, ex: 500 Internal Server Error]
```

### Regras Complementares:
1. **Título na Primeira Linha:** A primeira linha DEVE ser exatamente o título no formato `[TestOps QA][Classificação Técnica]: [Descrição]`.
2. **Sem Seção de Evidências no Texto:** Não crie títulos de anexos ou evidências dentro do texto do bug. As evidências (screenshots e vídeos) são enviadas diretamente via anexo na API do Jira.
