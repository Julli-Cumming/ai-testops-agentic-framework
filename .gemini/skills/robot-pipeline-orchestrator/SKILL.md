---
name: robot-pipeline-orchestrator
description: Diretrizes de arquitetura, padrões de bibliotecas Python e templates de suítes para o Robot Framework integrado ao Playwright, Google Gemini, Jira Cloud e Xray.
---

# 🤖 Skill: Robot Pipeline Orchestrator

Esta skill fornece os padrões de engenharia para criação, manutenção e execução de esteiras de QA contínuo com **Robot Framework**, integradas ao ecossistema TestOps QA, Google Gemini, Playwright e Jira Cloud / Xray.

---

## 📚 Conteúdo da Skill

1. **`references/robot_patterns.md`**: Padrões de design de bibliotecas Python (`@keyword`, `logger`, `scope`), decorators, tratamento de subprocessos para Playwright e captura de artefatos de falha.

---

## 🛠️ Regras de Engenharia para Bibliotecas Robot Framework

1. **Escopo e Exposição Explícita:**
   - Use sempre `@library(scope='SUITE', auto_keywords=False)`.
   - Exponha apenas métodos intencionais com o decorator `@keyword("Nome Da Keyword No Robot")`.
   - Métodos internos de suporte devem ser prefixados com underscore (ex: `_sincronizar_bug_jira`) para evitar poluição do catálogo de keywords do Robot.

2. **Logging Oficial:**
   - Nunca use `print()` nas bibliotecas de automação.
   - Use `from robot.api import logger`:
     - `logger.info("...")` para mensagens normais registradas no `log.html`.
     - `logger.console("...")` para feedback em tempo real no terminal CLI.
     - `logger.warn("...")` para alertas que devem se destacar no relatório.
     - `logger.debug("...")` para payloads JSON ou detalhes de baixo nível.

3. **Resolução de Caminhos do Workspace:**
   - Nunca assuma caminhos relativos fixos a partir do diretório onde o comando `robot` foi executado.
   - Resolva sempre a partir de uma âncora determinística (ex: raiz do projeto ou diretório da biblioteca via `Path(__file__).resolve()`).

4. **Isolamento de Credenciais:**
   - O arquivo `.env` deve ser carregado uma única vez na inicialização da biblioteca (`__init__`).
   - Nunca imprima valores de tokens ou chaves (`JIRA_API_TOKEN`, `GEMINI_API_KEY`) no console ou no `log.html`.
