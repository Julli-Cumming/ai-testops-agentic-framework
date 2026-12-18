#!/usr/bin/env python3
"""
Cliente CLI determinístico para integração com Jira Cloud REST API v2.
Utilizado pelas Skills e Agentes do Gemini CLI para operações de QA (TestOps QA).
Suporta fluxos de User Stories, Bugs (Story Bug / BUG / Erro) e Xray (Test, Test Set, Test Execution).
"""

import os
import sys
import json
import base64
import argparse
from pathlib import Path
from typing import Optional, Dict, Any, List
import requests
from dotenv import load_dotenv

# Localização automática do arquivo .env
POSSIVEIS_ENV = [
    Path(__file__).resolve().parent.parent.parent.parent / "Automacoes" / "Automacao" / ".env",
    Path(__file__).resolve().parent.parent.parent.parent / ".env",
    Path.cwd() / "Automacoes" / "Automacao" / ".env",
    Path.cwd() / ".env"
]

for env_path in POSSIVEIS_ENV:
    if env_path.exists():
        load_dotenv(dotenv_path=env_path)
        break

JIRA_URL = (os.getenv("JIRA_URL") or "").rstrip("/")
JIRA_EMAIL = os.getenv("JIRA_EMAIL") or ""
JIRA_API_TOKEN = os.getenv("JIRA_API_TOKEN") or ""
JIRA_PROJECT_KEY = os.getenv("JIRA_PROJECT_KEY") or "FLUB"
JIRA_BUG_ISSUE_TYPE = os.getenv("JIRA_BUG_ISSUE_TYPE") or "Bug"


def validar_credenciais() -> None:
    """Valida se as credenciais do Jira Cloud estão configuradas no .env."""
    faltantes = []
    if not JIRA_URL:
        faltantes.append("JIRA_URL")
    if not JIRA_EMAIL:
        faltantes.append("JIRA_EMAIL")
    if not JIRA_API_TOKEN:
        faltantes.append("JIRA_API_TOKEN")

    if faltantes:
        print(json.dumps({
            "status": "error",
            "message": f"Variáveis de ambiente ausentes no .env: {', '.join(faltantes)}"
        }, ensure_ascii=False))
        sys.exit(1)


def obter_headers() -> Dict[str, str]:
    """Gera cabeçalho HTTP com autenticação Basic (Email + API Token Atlassian)."""
    auth_str = f"{JIRA_EMAIL}:{JIRA_API_TOKEN}"
    auth_base64 = base64.b64encode(auth_str.encode()).decode()
    return {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Authorization": f"Basic {auth_base64}"
    }


def get_issue(issue_key: str) -> Optional[Dict[str, Any]]:
    """Consulta dados detalhados de uma Issue (História/Demanda) no Jira."""
    validar_credenciais()
    url = f"{JIRA_URL}/rest/api/2/issue/{issue_key}"
    headers = obter_headers()

    try:
        resp = requests.get(url, headers=headers, timeout=20)
        if resp.status_code == 200:
            data = resp.json()
            fields = data.get("fields", {})
            saida = {
                "status": "success",
                "key": data.get("key"),
                "id": data.get("id"),
                "type": fields.get("issuetype", {}).get("name", ""),
                "summary": fields.get("summary", ""),
                "description": fields.get("description", ""),
                "status_name": fields.get("status", {}).get("name", ""),
                "url": f"{JIRA_URL}/browse/{data.get('key')}"
            }
            return saida
        else:
            erro = {
                "status": "error",
                "code": resp.status_code,
                "message": resp.text
            }
            return erro
    except Exception as e:
        return {"status": "error", "message": str(e)}


def create_issue_link(inward_key: str, outward_key: str, link_type_name: str = "Relates") -> bool:
    """Cria vínculo (Issue Link) entre duas Issues no Jira."""
    url = f"{JIRA_URL}/rest/api/2/issueLink"
    headers = obter_headers()
    payload = {
        "type": {"name": link_type_name},
        "inwardIssue": {"key": inward_key},
        "outwardIssue": {"key": outward_key}
    }
    try:
        resp = requests.post(url, headers=headers, json=payload, timeout=20)
        return resp.status_code in [200, 201]
    except Exception:
        return False


def create_bug(title: str, repro_content: str, parent_key: Optional[str] = None, issue_type: Optional[str] = None) -> Optional[Dict[str, Any]]:
    """Cria um Bug (Story Bug, BUG ou Erro) no Jira e vincula à história de origem."""
    validar_credenciais()
    url = f"{JIRA_URL}/rest/api/2/issue"
    headers = obter_headers()

    tipo_escolhido = issue_type or JIRA_BUG_ISSUE_TYPE

    # Formatação limpa do laudo para visualização no Jira
    descricao_formatada = (
        f"{repro_content}\n\n"
        f"----\n"
        f"*Ambiente de Execução:* Automação Web (Playwright Desktop) - TestOps QA QA\n"
    )
    if parent_key:
        descricao_formatada += f"*História de Origem:* [{parent_key}|{JIRA_URL}/browse/{parent_key}]\n"

    payload = {
        "fields": {
            "project": {"key": JIRA_PROJECT_KEY},
            "summary": title,
            "description": descricao_formatada,
            "issuetype": {"name": tipo_escolhido}
        }
    }

    try:
        resp = requests.post(url, headers=headers, json=payload, timeout=20)
        # Fallback automático caso o tipo de issue não esteja ativo no projeto (ex: Story Bug -> Bug)
        if resp.status_code == 400 and tipo_escolhido != "Bug":
            payload["fields"]["issuetype"]["name"] = "Bug"
            resp = requests.post(url, headers=headers, json=payload, timeout=20)
            tipo_escolhido = "Bug"

        if resp.status_code in [200, 201]:
            data = resp.json()
            bug_key = data.get("key")
            
            # Se fornecida a história pai, cria o vínculo de relacionamento
            if parent_key:
                create_issue_link(inward_key=bug_key, outward_key=parent_key, link_type_name="Relates")

            saida = {
                "status": "success",
                "key": bug_key,
                "id": data.get("id"),
                "title": title,
                "type": tipo_escolhido,
                "parent_key": parent_key,
                "url": f"{JIRA_URL}/browse/{bug_key}"
            }
            return saida
        else:
            return {
                "status": "error",
                "code": resp.status_code,
                "message": resp.text
            }
    except Exception as e:
        return {"status": "error", "message": str(e)}


def add_comment(issue_key: str, comment_text: str) -> Optional[Dict[str, Any]]:
    """Adiciona um comentário formatado em uma Issue do Jira."""
    validar_credenciais()
    url = f"{JIRA_URL}/rest/api/2/issue/{issue_key}/comment"
    headers = obter_headers()

    payload = {
        "body": comment_text
    }

    try:
        resp = requests.post(url, headers=headers, json=payload, timeout=20)
        if resp.status_code in [200, 201]:
            data = resp.json()
            return {
                "status": "success",
                "comment_id": data.get("id"),
                "key": issue_key,
                "message": f"Comentário publicado com sucesso na demanda {issue_key}"
            }
        else:
            return {
                "status": "error",
                "code": resp.status_code,
                "message": resp.text
            }
    except Exception as e:
        return {"status": "error", "message": str(e)}


def create_test_suite_structure(story_key: str, gherkin_text: str) -> Dict[str, Any]:
    """
    Cria a estrutura Xray no Jira:
    1. Obtém dados da História (chave e título).
    2. Comenta os cenários BDD na História.
    3. Cria Issue do tipo Test com os passos Gherkin.
    4. Cria Issue do tipo Test Set contendo no título o número e o título da história.
    5. Cria Issue do tipo Test Execution contendo no título o número e o título da história.
    6. Vincula Test Set e Test Execution à História e ao Teste.
    """
    validar_credenciais()
    
    # 1. Busca dados da história
    historia = get_issue(story_key)
    if not historia or historia.get("status") != "success":
        return {
            "status": "error",
            "message": f"Não foi possível localizar a História {story_key} no Jira: {historia.get('message', '')}"
        }

    story_summary = historia.get("summary", "Sem Título")
    
    # 2. Adiciona comentário na história com os cenários
    comentario_historia = (
        f"h3. ✅ Cenários de Teste BDD (Gherkin) - TestOps QA QA\n\n"
        f"{{code:title=Gherkin Specification}}\n"
        f"{gherkin_text}\n"
        f"{{code}}\n\n"
        f"*Gerado automaticamente pelo Agente de IA para a demanda {story_key}.*"
    )
    add_comment(story_key, comentario_historia)

    headers = obter_headers()
    url_issue = f"{JIRA_URL}/rest/api/2/issue"

    # Nomenclatura mandatória: sempre adicionar no título o número da história e o título
    titulo_base = f"US #{story_key} - {story_summary}"

    # 3. Cria Issue de Caso de Teste (Test)
    test_type = os.getenv("JIRA_TEST_ISSUE_TYPE", "Test")
    payload_test = {
        "fields": {
            "project": {"key": JIRA_PROJECT_KEY},
            "summary": f"[Test] {titulo_base}",
            "description": f"h3. Especificação BDD / Cucumber\n\n{{code}}\n{gherkin_text}\n{{code}}",
            "issuetype": {"name": test_type}
        }
    }

    test_key = None
    resp_test = requests.post(url_issue, headers=headers, json=payload_test, timeout=20)
    if resp_test.status_code in [200, 201]:
        test_key = resp_test.json().get("key")
        create_issue_link(inward_key=test_key, outward_key=story_key, link_type_name="Relates")
    else:
        # Se tipo 'Test' não existir na instância, registra como Task
        payload_test["fields"]["issuetype"]["name"] = "Task"
        resp_fallback = requests.post(url_issue, headers=headers, json=payload_test, timeout=20)
        if resp_fallback.status_code in [200, 201]:
            test_key = resp_fallback.json().get("key")
            create_issue_link(inward_key=test_key, outward_key=story_key, link_type_name="Relates")

    # 4. Cria Test Set vinculado à história
    test_set_type = os.getenv("JIRA_TEST_SET_ISSUE_TYPE", "Test Set")
    payload_test_set = {
        "fields": {
            "project": {"key": JIRA_PROJECT_KEY},
            "summary": f"[Test Set] {titulo_base}",
            "description": f"Conjunto de Testes para homologação da demanda {story_key}.\n\n*História:* {story_summary}",
            "issuetype": {"name": test_set_type}
        }
    }
    test_set_key = None
    resp_set = requests.post(url_issue, headers=headers, json=payload_test_set, timeout=20)
    if resp_set.status_code in [200, 201]:
        test_set_key = resp_set.json().get("key")
        create_issue_link(inward_key=test_set_key, outward_key=story_key, link_type_name="Relates")
        if test_key:
            create_issue_link(inward_key=test_set_key, outward_key=test_key, link_type_name="Relates")

    # 5. Cria Test Execution vinculada à história e ao Test Set
    test_exec_type = os.getenv("JIRA_TEST_EXECUTION_ISSUE_TYPE", "Test Execution")
    payload_test_exec = {
        "fields": {
            "project": {"key": JIRA_PROJECT_KEY},
            "summary": f"[Test Execution] {titulo_base}",
            "description": f"Rodada de Execução dos testes automatizados para a demanda {story_key}.",
            "issuetype": {"name": test_exec_type}
        }
    }
    test_exec_key = None
    resp_exec = requests.post(url_issue, headers=headers, json=payload_test_exec, timeout=20)
    if resp_exec.status_code in [200, 201]:
        test_exec_key = resp_exec.json().get("key")
        create_issue_link(inward_key=test_exec_key, outward_key=story_key, link_type_name="Relates")
        if test_set_key:
            create_issue_link(inward_key=test_exec_key, outward_key=test_set_key, link_type_name="Relates")

    return {
        "status": "success",
        "story_key": story_key,
        "story_summary": story_summary,
        "test_key": test_key,
        "test_set_key": test_set_key,
        "test_exec_key": test_exec_key
    }


def main():
    parser = argparse.ArgumentParser(description="Jira & Xray QA Client CLI (TestOps QA)")
    subparsers = parser.add_subparsers(dest="command", required=True)

    # Subcomando: get-issue
    p_get = subparsers.add_parser("get-issue", help="Consulta detalhes de uma Demanda/História")
    p_get.add_argument("--key", required=True, help="Chave da Issue no Jira (ex: LUB-101)")

    # Subcomando: create-bug
    p_bug = subparsers.add_parser("create-bug", help="Cria um Bug (Story Bug / BUG / Erro)")
    p_bug.add_argument("--title", required=True, help="Título do Bug no padrão TestOps QA")
    p_bug.add_argument("--repro-file", required=True, help="Caminho do arquivo com o laudo de bug")
    p_bug.add_argument("--parent-key", help="Chave da User Story pai para relacionamento")
    p_bug.add_argument("--issue-type", help="Tipo da issue: 'Story Bug' (padrão), 'BUG' ou 'Erro'")

    # Subcomando: add-comment
    p_comment = subparsers.add_parser("add-comment", help="Adiciona comentário em uma Issue")
    p_comment.add_argument("--key", required=True, help="Chave da Issue no Jira")
    p_comment.add_argument("--comment-file", required=True, help="Caminho do arquivo com o texto do comentário")

    # Subcomando: create-test-suite
    p_suite = subparsers.add_parser("create-test-suite", help="Cria Test, Test Set e Test Execution no Jira/Xray")
    p_suite.add_argument("--story-key", required=True, help="Chave da User Story no Jira (ex: LUB-101)")
    p_suite.add_argument("--gherkin-file", required=True, help="Caminho do arquivo .feature ou passos BDD")

    args = parser.parse_args()

    if args.command == "get-issue":
        res = get_issue(args.key)
        print(json.dumps(res, indent=2, ensure_ascii=False))
        if res.get("status") != "success":
            sys.exit(1)

    elif args.command == "create-bug":
        with open(args.repro_file, "r", encoding="utf-8") as f:
            conteudo = f.read()
        res = create_bug(title=args.title, repro_content=conteudo, parent_key=args.parent_key, issue_type=args.issue_type)
        print(json.dumps(res, indent=2, ensure_ascii=False))
        if res.get("status") != "success":
            sys.exit(1)

    elif args.command == "add-comment":
        with open(args.comment_file, "r", encoding="utf-8") as f:
            conteudo = f.read()
        res = add_comment(issue_key=args.key, comment_text=conteudo)
        print(json.dumps(res, indent=2, ensure_ascii=False))
        if res.get("status") != "success":
            sys.exit(1)

    elif args.command == "create-test-suite":
        with open(args.gherkin_file, "r", encoding="utf-8") as f:
            conteudo = f.read()
        res = create_test_suite_structure(story_key=args.story_key, gherkin_text=conteudo)
        print(json.dumps(res, indent=2, ensure_ascii=False))
        if res.get("status") != "success":
            sys.exit(1)


if __name__ == "__main__":
    main()
