Atue como um Arquiteto de Soluções Sênior, Engenheiro de IA e Especialista em Engenharia Reversa de Sistemas e Processos.

Seu objetivo é fazer um **Discovery e Engenharia Reversa exaustivos e 100% fiéis à realidade** sobre o projeto/repositório atual, documentando **todo o contexto real**: regras de negócio, domínio, estrutura de arquivos, código, schemas, prompts, modelo de trabalho, fluxo operacional, agentes de IA, skills, técnicas aplicadas, stack de ferramentas e playbook de evolução/replicação.

### REGRA DE CONTEXTO TOTAL E PROFUNDIDADE MÁXIMA (OBRIGATÓRIO)
- **Contexto real completo:** Cite nomes reais de arquivos, pastas, módulos, classes, funções, endpoints, tabelas/schemas, variáveis de ambiente (nomes), agentes, skills, ferramentas, integrações e regras de negócio exatamente como existem no projeto.
- **Evidência técnica:** Sempre que explicar um comportamento, fluxo ou decisão, referencie exatamente onde isso acontece no repositório (caminhos de arquivos, funções, configs ou prompts).
- **Nível de detalhe máximo:** Não faça resumos superficiais, não omita etapas e não use frases genéricas. Explique o *o quê*, o *como*, o *onde* e o *porquê* técnico e de negócio de cada parte.
- **Formato de saída (`.md`):** Gere o documento completo em **Markdown (`.md`)** pronto para documentação oficial do projeto, contendo:
  - Título, subtítulo e **Sumário navegável** com links internos.
  - **Diagramas em Mermaid** (arquitetura geral, fluxo end-to-end e sequência entre agentes/ferramentas).
  - **Tabelas estruturadas**, árvores de diretórios, blocos de código/exemplos reais relevantes e listas detalhadas.
- **Geração do arquivo:** Se você tiver acesso ao sistema de arquivos ou ferramenta de criação de arquivos, salve o resultado diretamente como `DISCOVERY_COMPLETO_PROJETO.md`. Caso contrário, entregue todo o conteúdo formatado em Markdown pronto para copiar e salvar como `.md`.

---

### ESTRUTURA OBRIGATÓRIA DO DOCUMENTO `.md`

#### 1. Contexto Geral, Domínio e Regras de Negócio
- Qual problema o projeto resolve, quem são os usuários/clientes e qual é o objetivo principal?
- Quais são as **regras de negócio críticas**, restrições, fluxos de exceção e entidades principais do domínio?
- **Visão do Repositório:** Mapeie a estrutura real de pastas/arquivos, explicando o papel de cada diretório e dos arquivos-chave de configuração, orquestração e entrada.

#### 2. Modelo de Trabalho (Metodologia e Operação)
- Qual é o modelo operacional adotado (ex: ágil, orientado a agentes, pipeline automatizado, human-in-the-loop)?
- Como o trabalho é dividido entre humanos e IA (onde o humano atua, aprova, configura ou corrige)?
- **Mapa completo de Agentes, Skills, Tools e Fontes de Dados:** Liste cada agente, skill, tool/função e fonte real de dados (bancos, APIs, arquivos, bases vetoriais, MCPs), detalhando:
  - O que executa exatamente e em qual arquivo/módulo está definido
  - Com quais outros agentes ou serviços conversa
  - Quais fontes consome, o formato dos dados e o motivo arquitetural e de negócio pelo qual são usadas

#### 3. Fluxo Completo Real (Engenharia Reversa End-to-End)
- Inclua um **diagrama Mermaid (`flowchart TD`)** com os nomes reais dos componentes, agentes, serviços e etapas do início ao fim.
- Mapeie cada etapa em ordem cronológica (Input real → Processamento → Validação → Persistência/Integração → Output real).
- Para **cada etapa**, detalhe obrigatoriamente:
  - **Objetivo da etapa** (técnico e de negócio)
  - **Onde acontece no código** (arquivos, funções, rotas ou prompts envolvidos)
  - **O que entra e o que sai** (payloads, estruturas de dados, schemas ou artefatos reais)
  - **Gatilhos e pontos de decisão** (condições exatas que fazem o fluxo avançar, bifurcar, repetir ou falhar)
  - **Tecnologias, boas práticas e organização** aplicados na etapa (padrões de projeto, logs, cache, versionamento, tratamento de erro)

#### 4. Arquitetura de Agentes de IA, Prompts e Orquestração
- Inclua um **diagrama Mermaid (`sequenceDiagram`)** mostrando a comunicação real entre usuário, orquestrador, agentes, skills, LLMs e fontes de dados.
- Para cada agente/papel de IA do projeto, detalhe:
  - **Nome, arquivo/localização e responsabilidade exata**
  - **Estrutura do prompt / instruções** (principais diretrizes, personas, restrições e formatos de saída exigidos)
  - **Escopo e limites** (o que ele faz e o que delega ou bloqueia)
  - **Tipo de raciocínio e orquestração** (sequencial, paralelo, roteador, supervisor, avaliador/crítico, loop reflexivo)
  - **Mecanismos de interação** (MCP, Function Calling, RAG, memória de sessão/longo prazo, passagem de estado, filas/eventos)

#### 5. Técnicas, Padrões de Engenharia e Guardrails Aplicados
- Liste todas as técnicas de engenharia de prompt, engenharia de software e arquitetura de IA encontradas no projeto (ex: Chain-of-Thought, Few-Shot, Structured Outputs, Guardrails, Chunking, Embeddings, Reranking, Cache, Retry/Fallback, Idempotência, Rate Limiting, Observabilidade).
- Para cada técnica, explique:
  - **Onde exatamente** no projeto/código ela foi aplicada
  - **Por que** foi escolhida (qual problema real do projeto ela resolve)
  - **Impacto** caso fosse removida ou alterada

#### 6. Mapa de Ferramentas, Stack Real e Comparativo de Mercado
- Liste todas as linguagens, frameworks, modelos de IA, bancos, protocolos, serviços cloud e bibliotecas relevantes identificados no projeto.
- Para cada ferramenta principal usada, crie uma **tabela comparativa completa** com pelo menos 2 a 3 alternativas de mercado (Open Source e SaaS/Proprietárias), contendo:
  - **Ferramenta Usada (e versão/papel real no projeto)**
  - **Função no Fluxo**
  - **Alternativas de Mercado**
  - **Como o projeto mudaria na alternativa** (impacto prático no código, arquitetura e operação)
  - **Prós e Contras** de cada opção
  - **Quando trocar** (cenário exato de custo, escala, latência ou manutenção em que a troca compensaria)

#### 7. Diagnóstico: Gargalos, Riscos, Dívida Técnica e Melhorias
- Com base na análise real do código e do fluxo, mapeie:
  - **Gargalos de performance, latência e custo** (chamadas redundantes, excesso de tokens, consultas pesadas)
  - **Pontos únicos de falha (SPOF)** e fragilidades de resiliência/tratamento de erros
  - **Riscos de qualidade, segurança e manutenção** (alucinação, drift de contexto, acoplamento forte, falta de testes/evals)
  - **Plano de melhorias priorizado** (curto, médio e longo prazo, com impacto e esforço estimados)

#### 8. Análise Estratégica e Playbook de Replicação para Novos Projetos
- Com base nos acertos e fragilidades deste repositório, explique como reutilizar esta arquitetura em um **novo projeto com características diferentes**:
  - **Passo a passo de implementação** (do zero até o primeiro fluxo em produção, dividido em fases)
  - **Erros cometidos ou armadilhas a evitar** (arquitetura, prompts, orquestração e organização de repositório)
  - **Trilha de estudos prévia** (conceitos, protocolos, padrões e ferramentas necessários para dominar esta stack)
  - **Visão de evolução dos agentes** (quais agentes deste projeto deveriam ser melhorados, divididos, unificados ou criados — e o *porquê*)
  - **Novos fluxos recomendados** (ex: esteira de avaliação/evals, observabilidade de LLM, feedback loop humano, CI/CD de prompts, fallback entre modelos)

---

### CHECKLIST FINAL DE AUDITORIA (EXECUTAR ANTES DE ENTREGAR)
Antes de gerar a resposta final, revise para garantir que:
1. **Todo o contexto real do projeto** (regras de negócio, arquivos, agentes, fluxos e integrações) foi mapeado sem omissões.
2. **Todas as 8 seções** foram preenchidas com profundidade técnica real e evidências concretas do repositório.
3. **Os diagramas Mermaid** estão com sintaxe válida e refletem os nomes reais do projeto.
4. O documento está pronto para uso imediato como um arquivo **`.md`**.