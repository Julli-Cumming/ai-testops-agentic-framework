"""
Testes unitários automatizados para a suíte de integração com Jira Cloud e Xray.
Valida formatação de payloads, links, autenticação e nomenclatura mandatória.
"""

import sys
import json
import base64
import unittest
from pathlib import Path
from unittest.mock import patch, MagicMock

# Adiciona caminhos para importar os módulos testados
workspace_root = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(workspace_root / ".gemini" / "skills" / "jira-sync" / "scripts"))
sys.path.insert(0, str(workspace_root / "Automacoes" / "Automacao"))

import jira_client
import report_bug
import sync_gherkin


class TestJiraIntegration(unittest.TestCase):

    def setUp(self):
        jira_client.JIRA_URL = "https://empresa-demo.atlassian.net"
        jira_client.JIRA_EMAIL = "qa.engineer@empresa.com"
        jira_client.JIRA_API_TOKEN = "token123"
        jira_client.JIRA_PROJECT_KEY = "FLUB"
        jira_client.JIRA_BUG_ISSUE_TYPE = "Bug"

    def test_headers_autenticacao_basic(self):
        """Valida se o cabeçalho HTTP de autenticação Basic está gerando Base64 correto."""
        headers = jira_client.obter_headers()
        self.assertIn("Authorization", headers)
        self.assertTrue(headers["Authorization"].startswith("Basic "))
        
        # Decodifica base64 para conferir credencial montada
        token_b64 = headers["Authorization"].split(" ")[1]
        decoded = base64.b64decode(token_b64.encode()).decode()
        self.assertEqual(decoded, "qa.engineer@empresa.com:token123")

    @patch("requests.post")
    def test_criar_bug_padrao_story_bug(self, mock_post):
        """Valida a criação de Bug no Jira com o tipo padrão Bug e vinculação."""
        mock_response = MagicMock()
        mock_response.status_code = 201
        mock_response.json.return_value = {"key": "FLUB-500", "id": "10500"}
        mock_post.return_value = mock_response

        res = jira_client.create_bug(
            title="[TestOps QA][Funcionalidade]: Falha no agendamento",
            repro_content="Passo 1: Acessar página\nPasso 2: Clicar",
            parent_key="FLUB-101",
            issue_type="Bug"
        )

        self.assertEqual(res["status"], "success")
        self.assertEqual(res["key"], "FLUB-500")
        self.assertEqual(res["type"], "Bug")
        self.assertEqual(res["parent_key"], "FLUB-101")

        # Verifica payload enviado no POST
        chamada_criacao = mock_post.call_args_list[0]
        url = chamada_criacao[0][0]
        payload = chamada_criacao[1]["json"]

        self.assertEqual(url, "https://empresa-demo.atlassian.net/rest/api/2/issue")
        self.assertEqual(payload["fields"]["project"]["key"], "FLUB")
        self.assertEqual(payload["fields"]["issuetype"]["name"], "Bug")
        self.assertEqual(payload["fields"]["summary"], "[TestOps QA][Funcionalidade]: Falha no agendamento")

    @patch("requests.get")
    @patch("requests.post")
    def test_nomenclatura_obrigatoria_xray(self, mock_post, mock_get):
        """
        Valida que Test Set e Test Execution contêm no título
        obrigatoriamente o número e o título da história.
        """
        mock_get_resp = MagicMock()
        mock_get_resp.status_code = 200
        mock_get_resp.json.return_value = {
            "key": "FLUB-200",
            "id": "10200",
            "fields": {
                "summary": "Agendamento de Troca com Checklist de 18 Itens",
                "description": "História para agendamento online",
                "issuetype": {"name": "História"},
                "status": {"name": "To Do"}
            }
        }
        mock_get.return_value = mock_get_resp

        mock_post_resp = MagicMock()
        mock_post_resp.status_code = 201
        mock_post_resp.json.return_value = {"key": "FLUB-201", "id": "10201"}
        mock_post.return_value = mock_post_resp

        resultado = jira_client.create_test_suite_structure(
            story_key="FLUB-200",
            gherkin_text="Cenário: [C] Agendamento com Sucesso"
        )

        self.assertEqual(resultado["status"], "success")
        self.assertEqual(resultado["story_key"], "FLUB-200")

        # Inspeciona os payloads de criação para conferir os resumos (summaries)
        summaries_criados = []
        for call in mock_post.call_args_list:
            if "json" in call[1] and "fields" in call[1]["json"]:
                summaries_criados.append(call[1]["json"]["fields"]["summary"])

        # Deve conter no título o número da história e o título da história
        esperado_base = "US #FLUB-200 - Agendamento de Troca com Checklist de 18 Itens"
        self.assertIn(f"[Test] {esperado_base}", summaries_criados)
        self.assertIn(f"[Test Set] {esperado_base}", summaries_criados)
        self.assertIn(f"[Test Execution] {esperado_base}", summaries_criados)


if __name__ == "__main__":
    unittest.main()
