"""
Biblioteca Mestre de Integração para Robot Framework: Google Gemini, Playwright e Jira Cloud / Xray.
Desenvolvida seguindo os padrões de Engenharia de Qualidade da TestOps QA (FleetLub Web).
"""

import os
import re
import sys
import time
import json
import subprocess
from pathlib import Path
from typing import Optional, Dict, Any, Union, List

from dotenv import load_dotenv
from robot.api import logger
from robot.api.deco import keyword, library

try:
    from google import genai
    from google.genai import types
    HAS_GENAI_SDK = True
except ImportError:
    HAS_GENAI_SDK = False
    import requests


@library(scope="SUITE", auto_keywords=False)
class GeminiLibrary:
    """Biblioteca Oficial da TestOps QA para Robot Framework.

    Integra Agentes de IA do Google Gemini com a execução real do Playwright
    e a sincronização de Demandas e Testes com o Jira Cloud / Xray.
    """

    ROBOT_LIBRARY_SCOPE = "SUITE"
    ROBOT_AUTO_KEYWORDS = False

    def __init__(self, env_path: Optional[str] = None):
        # Determina a raiz do workspace baseando-se na hierarquia da pasta
        # Automacoes/Pipeline/libraries -> 3 níveis acima é a raiz
        self.workspace_root = Path(__file__).resolve().parents[3]
        self.env_loaded_path: Optional[Path] = None
        self._load_environment(env_path)

        self.api_key = os.getenv("GEMINI_API_KEY", "")
        self.client = None
        if HAS_GENAI_SDK and self.api_key:
            try:
                self.client = genai.Client(api_key=self.api_key)
                logger.info("Cliente Google GenAI oficial inicializado com sucesso.")
            except Exception as e:
                logger.warn(f"Falha ao instanciar genai.Client: {e}. Fallback para requests ativado.")

    def _load_environment(self, env_path: Optional[str] = None) -> None:
        """Localiza e carrega variáveis do .env uma única vez."""
        candidatos = []
        if env_path:
            candidatos.append(Path(env_path))
            candidatos.append(self.workspace_root / env_path)

        candidatos.extend([
            self.workspace_root / "Automacoes" / "Automacao" / ".env",
            self.workspace_root / ".env",
            Path.cwd() / "Automacoes" / "Automacao" / ".env",
            Path.cwd() / ".env"
        ])

        for c in candidatos:
            if c.exists() and c.is_file():
                load_dotenv(dotenv_path=c)
                self.env_loaded_path = c.resolve()
                logger.info(f"Variáveis de ambiente carregadas de: {self.env_loaded_path}")
                return

        logger.warn("Aviso: Nenhum arquivo .env foi localizado nos caminhos padrão.")

    def _resolver_caminho_agente(self, caminho_ou_nome: str) -> Path:
        """Localiza o arquivo markdown do agente resolvendo referências nativas e legadas."""
        limpo = caminho_ou_nome.strip()
        candidatos = [
            Path(limpo),
            self.workspace_root / limpo,
            self.workspace_root / ".gemini" / "agents" / limpo,
            self.workspace_root / ".gemini" / "agents" / f"{limpo}.md",
            self.workspace_root / "Automacoes" / "Agentes" / limpo,
            self.workspace_root / "Automacoes" / "Agentes" / f"{limpo}.md"
        ]

        # Mapeamento de compatibilidade
        mapeamento_legado = {
            "qa-gherkin-agent.md": "qa-gherkin-specialist.md",
            "qa-auditor-agent.md": "qa-bug-auditor.md",
            "qa-bug-agent.md": "qa-bug-auditor.md"
        }
        nome_arquivo = Path(limpo).name
        if nome_arquivo in mapeamento_legado:
            candidatos.insert(0, self.workspace_root / ".gemini" / "agents" / mapeamento_legado[nome_arquivo])

        for cand in candidatos:
            if cand.exists() and cand.is_file():
                return cand.resolve()

        raise FileNotFoundError(f"Arquivo do Agente não encontrado: {caminho_ou_nome}")

    def _extrair_instrucoes_agente(self, caminho_arquivo: Path) -> str:
        """Lê o arquivo .md do agente e extrai as diretrizes, removendo frontmatter YAML."""
        conteudo = caminho_arquivo.read_text(encoding="utf-8")
        padrao_yaml = r"^---\s*\n(.*?)\n---\s*\n"
        match = re.match(padrao_yaml, conteudo, flags=re.DOTALL)
        if match:
            instrucoes = conteudo[match.end():].strip()
        else:
            instrucoes = conteudo.strip()
        return instrucoes

    def _chamar_api_gemini(self, prompt: str, system_instruction: str, model_name: str = "gemini-2.5-flash") -> str:
        """Realiza a chamada ao Google Gemini com política de retentativa exponencial contra 503."""
        if not self.api_key:
            raise ValueError("GEMINI_API_KEY não configurada no ambiente (.env).")

        max_tentativas = 3
        espera = 2.0

        for tentativa in range(1, max_tentativas + 1):
            try:
                if self.client:
                    config = types.GenerateContentConfig(
                        system_instruction=system_instruction if system_instruction else None
                    )
                    resp = self.client.models.generate_content(
                        model=model_name,
                        contents=prompt,
                        config=config
                    )
                    return resp.text.strip()
                else:
                    # Fallback REST caso o SDK não esteja ativo
                    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model_name}:generateContent?key={self.api_key}"
                    headers = {"Content-Type": "application/json"}
                    payload: Dict[str, Any] = {
                        "contents": [{"parts": [{"text": prompt}]}]
                    }
                    if system_instruction:
                        payload["systemInstruction"] = {"parts": [{"text": system_instruction}]}

                    response = requests.post(url, headers=headers, json=payload, timeout=30)
                    if response.status_code == 503:
                        logger.warn(f"Gemini 503 (Servidor sobrecarregado). Tentativa {tentativa}/{max_tentativas}. Aguardando {espera}s...")
                        time.sleep(espera)
                        espera *= 1.5
                        continue

                    if response.status_code != 200:
                        raise RuntimeError(f"Erro na API do Gemini ({response.status_code}): {response.text}")

                    dados = response.json()
                    return dados["candidates"][0]["content"]["parts"][0]["text"].strip()

            except Exception as e:
                if tentativa == max_tentativas:
                    logger.error(f"Esgotadas as {max_tentativas} tentativas de conexão com o Gemini: {e}")
                    raise e
                logger.warn(f"Falha de conexão com Gemini ({e}). Tentativa {tentativa}/{max_tentativas}. Aguardando {espera}s...")
                time.sleep(espera)
                espera *= 1.5

        raise RuntimeError("Falha ao comunicar com o modelo Gemini.")

    # =========================================================================
    # KEYWORDS DO ROBOT FRAMEWORK COM ASSINATURAS EXPLÍCITAS E SEGURAS
    # =========================================================================

    @keyword("Chamar Gemini Com Agente")
    def chamar_gemini_com_agente(self, arg1: str, arg2: str, arg3: Optional[str] = None) -> str:
        """Invoca o Google Gemini aplicando as instruções de um Agente de IA.

        Suporta tanto:
        - Chamar Gemini Com Agente | ${GHERKIN_AGENT} | ${PROMPT}
        - Chamar Gemini Com Agente | ${ENV_FILE_PATH} | ${GHERKIN_AGENT} | ${PROMPT}
        """
        if arg3 is not None:
            # 3 argumentos passados: env, agente, prompt
            caminho_env = arg1
            caminho_agente = arg2
            prompt = arg3
            if caminho_env and not self.env_loaded_path:
                self._load_environment(caminho_env)
        else:
            # 2 argumentos passados: agente, prompt
            caminho_agente = arg1
            prompt = arg2

        arquivo_agente = self._resolver_caminho_agente(caminho_agente)
        instrucoes = self._extrair_instrucoes_agente(arquivo_agente)
        logger.info(f"Regras do agente '{arquivo_agente.name}' carregadas com sucesso.")
        logger.console(f"[AI] Acionando modelo Gemini com regras de '{arquivo_agente.name}'...")

        resposta = self._chamar_api_gemini(prompt=prompt, system_instruction=instrucoes)
        return resposta

    @keyword("Salvar Cenario Feature")
    def salvar_cenario_feature(self, caminho_feature: str, conteudo_gherkin: str) -> str:
        """Salva o conteúdo BDD/Gherkin limpo em arquivo .feature."""
        path_obj = Path(caminho_feature)
        if not path_obj.is_absolute():
            path_obj = self.workspace_root / path_obj

        path_obj.parent.mkdir(parents=True, exist_ok=True)

        # Higieniza delimitadores de markdown caso o LLM os tenha incluído
        texto_limpo = conteudo_gherkin.strip()
        texto_limpo = re.sub(r"^```(gherkin|cucumber)?", "", texto_limpo, flags=re.IGNORECASE)
        texto_limpo = re.sub(r"```$", "", texto_limpo).strip()

        path_obj.write_text(texto_limpo + "\n", encoding="utf-8")
        logger.info(f"Arquivo de Feature salvo em: {path_obj}")
        logger.console(f"[BDD] Cenário salvo com sucesso em: {path_obj.relative_to(self.workspace_root)}")
        return str(path_obj)

    @keyword("Auditar Cenario Gherkin")
    def auditar_cenario_gherkin(self, arg1: str, arg2: Optional[str] = None, arg3: Optional[str] = None) -> str:
        """Audita um cenário Gherkin contra as regras de conformidade TestOps QA.

        Suporta com flexibilidade:
        - Auditar Cenario Gherkin | ${cenario}
        - Auditar Cenario Gherkin | ${cenario} | ${BUG_AUDITOR_AGENT}
        - Auditar Cenario Gherkin | ${GHERKIN_AGENT} | ${cenario}
        - Auditar Cenario Gherkin | ${ENV} | ${GHERKIN_AGENT} | ${cenario}
        """
        caminho_agente = "qa-bug-auditor.md"
        cenario = ""

        if arg3 is not None:
            # env, agente, cenario
            caminho_agente = arg2
            cenario = arg3
        elif arg2 is not None:
            # Verifica qual dos dois é o arquivo de agente e qual é o conteúdo
            if str(arg1).strip().endswith(".md") or "agent" in str(arg1).lower():
                caminho_agente = arg1
                cenario = arg2
            else:
                cenario = arg1
                caminho_agente = arg2
        else:
            cenario = arg1

        prompt = (
            "Por favor, audite tecnicamente este cenário Gherkin de acordo com os padrões TestOps QA Web (FleetLub) "
            "(nomenclatura, tags [C]/[R], vocabulário Web e regras de negócio):\n\n"
            f"{cenario}"
        )
        return self.chamar_gemini_com_agente(caminho_agente, prompt)

    @keyword("Executar Teste Playwright")
    def executar_teste_playwright(self, spec_relativo: str, timeout_segundos: int = 120) -> Dict[str, Any]:
        """Executa um teste real do Playwright via CLI e captura artefatos em caso de erro."""
        pasta_playwright = self.workspace_root / "Automacoes" / "Playwright"
        if not pasta_playwright.exists():
            raise FileNotFoundError(f"Diretório do Playwright não encontrado em: {pasta_playwright}")

        logger.console(f"\n[PLAYWRIGHT] Disparando teste: {spec_relativo}...")
        logger.info(f"Executando npx playwright test {spec_relativo} em {pasta_playwright}")

        npx_cmd = "npx.cmd" if sys.platform == "win32" else "npx"
        comando = [npx_cmd, "playwright", "test", spec_relativo, "--reporter=list"]

        try:
            processo = subprocess.run(
                comando,
                cwd=str(pasta_playwright),
                capture_output=True,
                text=True,
                timeout=timeout_segundos,
                shell=(sys.platform == "win32")
            )
            stdout = processo.stdout or ""
            stderr = processo.stderr or ""
            saida_combinada = f"{stdout}\n{stderr}".strip()
            sucesso = (processo.returncode == 0)

            status = "PASS" if sucesso else "FAIL"
            logger.info(f"Playwright finalizado com código: {processo.returncode} ({status})")

            # Localiza possíveis screenshots geradas recentemente em test-results/
            pasta_results = pasta_playwright / "test-results"
            screenshot_recente = None
            if pasta_results.exists():
                imagens = list(pasta_results.glob("**/*.png"))
                if imagens:
                    imagens.sort(key=lambda p: p.stat().st_mtime, reverse=True)
                    screenshot_recente = str(imagens[0])

            resultado = {
                "status": status,
                "exit_code": processo.returncode,
                "output": saida_combinada,
                "spec": spec_relativo,
                "screenshot": screenshot_recente
            }

            if not sucesso:
                logger.warn(f"Playwright detectou falha no teste {spec_relativo}.\n{saida_combinada}")
            else:
                logger.console(f"[PLAYWRIGHT] Teste {spec_relativo} passou com sucesso!")

            return resultado

        except subprocess.TimeoutExpired:
            msg = f"Timeout de {timeout_segundos}s excedido ao executar Playwright para {spec_relativo}."
            logger.error(msg)
            return {
                "status": "FAIL",
                "exit_code": -1,
                "output": msg,
                "spec": spec_relativo,
                "screenshot": None
            }

    @keyword("Analisar E Reportar Bug")
    def analisar_e_reportar_bug(
        self,
        arg1: str,
        arg2: str,
        arg3: Optional[str] = None,
        arg4: Optional[str] = None,
        arg5: Optional[str] = None
    ) -> str:
        """Audita uma falha de teste com o agente de bugs TestOps QA e registra no Jira Cloud (Story Bug).

        Suporta tanto:
        - Analisar E Reportar Bug | ${log} | ${TEST_NAME} | ${evidencia}
        - Analisar E Reportar Bug | ${ENV} | ${BUG_AGENT} | ${log} | ${TEST_NAME}
        """
        caminho_agente = "qa-bug-auditor.md"
        caminho_evidencia = None
        story_key = None

        if arg4 is not None:
            # Assinatura legada: (env, agente, log, nome_teste, [evidencia])
            caminho_agente = arg2
            log_erro = arg3
            nome_teste = arg4
            caminho_evidencia = arg5
        else:
            # Assinatura moderna: (log, nome_teste, [evidencia])
            log_erro = arg1
            nome_teste = arg2
            caminho_evidencia = arg3

        logger.console(f"\n[AI-AUDITOR] Analisando falha e gerando Laudo de Bug TestOps QA para: {nome_teste}...")

        prompt = (
            f"O teste automatizado '{nome_teste}' falhou durante a execução da esteira.\n"
            f"Log da falha / stacktrace:\n\n{log_erro}\n\n"
            "Classifique tecnicamente o erro e gere o relatório completo de Bug seguindo rigorosamente "
            "o padrão e as seções obrigatórias da TestOps QA Web (FleetLub)."
        )

        relatorio_bug = self.chamar_gemini_com_agente(caminho_agente, prompt)

        # Salva o laudo gerado em arquivo
        caminho_report = self.workspace_root / "Automacoes" / "Automacao" / "ultimo_bug_detectado.txt"
        caminho_report.parent.mkdir(parents=True, exist_ok=True)
        caminho_report.write_text(relatorio_bug, encoding="utf-8")
        logger.info(f"Relatório de bug salvo localmente em: {caminho_report}")
        logger.console(f"[AI-AUDITOR] Laudo de Bug gerado com sucesso.")

        # Sincronização automatizada com o Jira caso credenciais existam
        self._sincronizar_bug_jira(relatorio_bug, story_key, caminho_evidencia)

        return relatorio_bug

    def _sincronizar_bug_jira(self, relatorio_bug: str, story_key: Optional[str] = None, caminho_evidencia: Optional[str] = None) -> None:
        """Envia o bug auditado para o Jira Cloud através do jira_client.py."""
        script_jira = self.workspace_root / ".gemini" / "skills" / "jira-sync" / "scripts" / "jira_client.py"
        if not script_jira.exists():
            script_jira = self.workspace_root / "Automacoes" / "Automacao" / "report_bug.py"

        if not script_jira.exists():
            logger.warn("Script de sincronização do Jira não foi encontrado.")
            return

        caminho_report = self.workspace_root / "Automacoes" / "Automacao" / "ultimo_bug_detectado.txt"
        linhas = [l.strip() for l in relatorio_bug.splitlines() if l.strip()]
        titulo = linhas[0] if linhas else "[TestOps QA][Funcionalidade]: Falha em teste automatizado Web"

        comando = [
            sys.executable,
            str(script_jira),
            "create-bug",
            "--title", titulo,
            "--repro-file", str(caminho_report),
            "--issue-type", "Story Bug"
        ]
        if story_key:
            comando.extend(["--parent-key", str(story_key)])

        logger.info(f"Disparando sincronização com Jira Cloud: {script_jira.name}")
        try:
            res = subprocess.run(comando, capture_output=True, text=True, timeout=25)
            if res.returncode == 0:
                logger.console("[JIRA] Bug (Story Bug) sincronizado com sucesso no Jira Board!")
                logger.info(f"Resposta Jira:\n{res.stdout}")
            else:
                logger.warn(f"Falha ao registrar bug no Jira: {res.stderr or res.stdout}")
        except Exception as e:
            logger.warn(f"Erro na execução da sincronização Jira: {e}")

    @keyword("Acionar Sincronizador Gherkin")
    def acionar_sincronizador_gherkin(self, caminho_feature: str, story_key: Optional[str] = None) -> str:
        """Sincroniza os cenários Gherkin com o Jira Cloud e Xray (Test, Test Set e Test Execution)."""
        script_sync = self.workspace_root / "Automacoes" / "Automacao" / "sync_gherkin.py"
        if not script_sync.exists():
            return f"Sincronizador {script_sync} não localizado."

        logger.console(f"[JIRA] Sincronizando feature '{Path(caminho_feature).name}' com Jira Board e Xray...")
        comando = [sys.executable, str(script_sync), str(caminho_feature)]
        if story_key:
            comando.extend(["--story-key", str(story_key)])

        try:
            resultado = subprocess.run(comando, capture_output=True, text=True, timeout=30)
            logger.info(f"Retorno do sync_gherkin:\n{resultado.stdout}")
            logger.console("[JIRA] Sincronização BDD finalizada com sucesso.")
            return resultado.stdout
        except subprocess.TimeoutExpired:
            logger.warn("Sincronização atingiu o timeout.")
            return "Timeout na sincronização com o Jira."
