# Padrões Técnicos para Bibliotecas e Suítes do Robot Framework

Este documento estabelece as diretrizes de código para a integração do Robot Framework com Playwright, Google Gemini, Jira Cloud e Xray.

---

## 1. Estrutura Canônica de Biblioteca Customizada

```python
from pathlib import Path
from typing import Optional, Dict, Any
from robot.api import logger
from robot.api.deco import keyword, library
from dotenv import load_dotenv

@library(scope='SUITE', auto_keywords=False)
class GeminiLibrary:
    """Biblioteca Mestre de Integração entre Robot Framework, Google Gemini e Playwright."""

    ROBOT_LIBRARY_SCOPE = 'SUITE'
    ROBOT_AUTO_KEYWORDS = False

    def __init__(self, env_path: Optional[str] = None):
        self.workspace_root = Path(__file__).resolve().parent.parent.parent.parent
        self._load_environment(env_path)

    def _load_environment(self, env_path: Optional[str]) -> None:
        if env_path and Path(env_path).exists():
            load_dotenv(env_path)
        else:
            default_env = self.workspace_root / "Automacoes" / "Automacao" / ".env"
            if default_env.exists():
                load_dotenv(default_env)

    @keyword("Nome Da Minha Keyword")
    def nome_da_keyword(self, parametro: str) -> str:
        logger.info(f"Executando ação para: {parametro}")
        return "resultado"
```

---

## 2. Padrão de Execução de Testes Playwright via Robot

Ao executar suítes Playwright a partir do Robot Framework:

1. Utilize `subprocess.run` apontando para o binário `npx playwright test`.
2. Configure o diretório de trabalho (`cwd`) explicitamente como `Automacoes/Playwright/`.
3. Capture o código de retorno:
   - Código `0`: Teste passou.
   - Código diferente de `0`: Teste falhou.
4. Ao identificar falha:
   - Extraia o log de erro (`stdout` e `stderr`).
   - Inspecione a pasta `Automacoes/Playwright/test-results/` para localizar capturas de tela geradas (`.png`) e vídeos (`.webm`).
   - Repasse esses artefatos para o agente auditor de bugs (`qa-bug-auditor`).

---

## 3. Diretiva de Armazenamento de Relatórios de Execução

Ao invocar o comando `robot` no terminal ou em pipelines de CI/CD, sempre utilize a flag `--outputdir`:

```bash
robot --outputdir Automacoes/Pipeline/results Automacoes/Pipeline/suites/esteira_qa_ia.robot
```

Isso garante que `output.xml`, `log.html` e `report.html` fiquem isolados, mantendo a raiz do repositório limpa e adequada para versionamento.
