#!/usr/bin/env python3
"""
Cliente CLI determinístico para integração com Azure DevOps REST API v7.1.
Utilizado pelas Skills e Agentes do Gemini CLI para operações de QA.
"""

import os
import sys
import json
import base64
import argparse
import html
import xml.etree.ElementTree as ET
from pathlib import Path
import requests
from dotenv import load_dotenv

# Localiza e carrega o arquivo .env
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

ORGANIZATION = os.getenv("AZURE_ORGANIZATION")
PROJECT = os.getenv("AZURE_PROJECT")
PAT = os.getenv("AZURE_PAT")


def validar_credenciais():
    """Valida se as variáveis de ambiente necessárias estão configuradas."""
    faltantes = []
    if not ORGANIZATION:
        faltantes.append("AZURE_ORGANIZATION")
    if not PROJECT:
        faltantes.append("AZURE_PROJECT")
    if not PAT:
        faltantes.append("AZURE_PAT")

    if faltantes:
        print(json.dumps({
            "status": "error",
            "message": f"Variáveis de ambiente ausentes no .env: {', '.join(faltantes)}"
        }, ensure_ascii=False))
        sys.exit(1)


def obter_headers(content_type="application/json"):
    """Gera cabeçalho HTTP com autenticação Basic (PAT)."""
    auth_str = f":{PAT}"
    auth_base64 = base64.b64encode(auth_str.encode()).decode()
    return {
        "Content-Type": content_type,
        "Authorization": f"Basic {auth_base64}"
    }


def obter_url_base():
    """Retorna a URL base limpa da organização e projeto."""
    org = ORGANIZATION.rstrip("/")
    if org.startswith("http"):
        return f"{org}/{PROJECT}"
    return f"https://dev.azure.com/{org}/{PROJECT}"


def get_story(story_id):
    """Busca dados detalhados de uma User Story no Azure DevOps."""
    validar_credenciais()
    url = f"{obter_url_base()}/_apis/wit/workitems/{story_id}?$expand=relations&api-version=7.1"
    headers = obter_headers()

    try:
        resp = requests.get(url, headers=headers, timeout=20)
        if resp.status_code == 200:
            fields = resp.json().get("fields", {})
            saida = {
                "status": "success",
                "id": story_id,
                "type": fields.get("System.WorkItemType"),
                "title": fields.get("System.Title", ""),
                "description": fields.get("System.Description", ""),
                "acceptance_criteria": fields.get("Microsoft.VSTS.Common.AcceptanceCriteria", ""),
                "state": fields.get("System.State", "")
            }
            print(json.dumps(saida, indent=2, ensure_ascii=False))
        else:
            print(json.dumps({
                "status": "error",
                "code": resp.status_code,
                "message": resp.text
            }, ensure_ascii=False))
            sys.exit(1)
    except Exception as e:
        print(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False))
        sys.exit(1)


def create_bug(title, repro_steps_html, parent_id=None):
    """Cria um Work Item do tipo Bug e opcionalmente vincula a um item pai."""
    validar_credenciais()
    url = f"{obter_url_base()}/_apis/wit/workitems/$Bug?api-version=7.1"
    headers = obter_headers(content_type="application/json-patch+json")

    payload = [
        {"op": "add", "path": "/fields/System.Title", "value": title},
        {"op": "add", "path": "/fields/Microsoft.VSTS.TCM.ReproSteps", "value": f"<div>{repro_steps_html}</div>"}
    ]

    if parent_id:
        parent_url = f"{obter_url_base()}/_apis/wit/workItems/{parent_id}"
        payload.append({
            "op": "add",
            "path": "/relations/-",
            "value": {
                "rel": "System.LinkTypes.Hierarchy-Reverse",
                "url": parent_url,
                "attributes": {"comment": f"Bug vinculado a User Story #{parent_id}"}
            }
        })

    try:
        resp = requests.post(url, headers=headers, json=payload, timeout=20)
        if resp.status_code in [200, 201]:
            bug_id = resp.json()["id"]
            print(json.dumps({
                "status": "success",
                "id": bug_id,
                "title": title,
                "parent_id": parent_id,
                "url": f"{obter_url_base()}/_workitems/edit/{bug_id}"
            }, indent=2, ensure_ascii=False))
        else:
            print(json.dumps({
                "status": "error",
                "code": resp.status_code,
                "message": resp.text
            }, ensure_ascii=False))
            sys.exit(1)
    except Exception as e:
        print(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False))
        sys.exit(1)


def gherkin_para_xml_passos(texto_gherkin):
    """Converte linhas de Gherkin/BDD em estrutura XML de passos do Azure DevOps."""
    linhas = [l.strip() for l in texto_gherkin.splitlines() if l.strip()]
    root = ET.Element("steps", id="0", last=str(len(linhas) + 1))

    step_num = 2
    for linha in linhas:
        step = ET.SubElement(root, "step", id=str(step_num), type="ValidateStep")
        
        # Separação heurística de Ação vs Resultado Esperado se houver marcador
        if linha.lower().startswith(("então", "then")):
            action = "Validar resultado esperado na interface"
            expected = html.escape(linha)
        else:
            action = html.escape(linha)
            expected = "Sistema responde conforme a regra"

        p_action = ET.SubElement(step, "parameterizedString", isformatted="true")
        p_action.text = action

        p_expected = ET.SubElement(step, "parameterizedString", isformatted="true")
        p_expected.text = expected

        ET.SubElement(step, "description")
        step_num += 1

    return ET.tostring(root, encoding="unicode")


def create_test_case(title, steps_text, story_id=None, priority=1):
    """Cria um Work Item do tipo Test Case com passos XML e vincula à história."""
    validar_credenciais()
    url = f"{obter_url_base()}/_apis/wit/workitems/$Test%20Case?api-version=7.1-preview.3"
    headers = obter_headers(content_type="application/json-patch+json")

    xml_passos = gherkin_para_xml_passos(steps_text)

    payload = [
        {"op": "add", "path": "/fields/System.Title", "value": title},
        {"op": "add", "path": "/fields/Microsoft.VSTS.Common.Priority", "value": int(priority)},
        {"op": "add", "path": "/fields/Microsoft.VSTS.TCM.Steps", "value": xml_passos}
    ]

    if story_id:
        story_url = f"{obter_url_base()}/_apis/wit/workItems/{story_id}"
        payload.append({
            "op": "add",
            "path": "/relations/-",
            "value": {
                "rel": "Microsoft.VSTS.Common.TestedBy-Reverse",
                "url": story_url,
                "attributes": {"comment": f"Caso de Teste cobrindo a User Story #{story_id}"}
            }
        })

    try:
        resp = requests.post(url, headers=headers, json=payload, timeout=20)
        if resp.status_code in [200, 201]:
            tc_id = resp.json()["id"]
            print(json.dumps({
                "status": "success",
                "id": tc_id,
                "title": title,
                "story_id": story_id,
                "url": f"{obter_url_base()}/_workitems/edit/{tc_id}"
            }, indent=2, ensure_ascii=False))
        else:
            print(json.dumps({
                "status": "error",
                "code": resp.status_code,
                "message": resp.text
            }, ensure_ascii=False))
            sys.exit(1)
    except Exception as e:
        print(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False))
        sys.exit(1)


def add_comment(work_item_id, comment_html):
    """Adiciona um comentário ou registro de histórico no Work Item."""
    validar_credenciais()
    url = f"{obter_url_base()}/_apis/wit/workitems/{work_item_id}?api-version=7.1"
    headers = obter_headers(content_type="application/json-patch+json")

    payload = [
        {"op": "add", "path": "/fields/System.History", "value": f"<div>{comment_html}</div>"}
    ]

    try:
        resp = requests.patch(url, headers=headers, json=payload, timeout=20)
        if resp.status_code in [200, 201]:
            print(json.dumps({
                "status": "success",
                "id": work_item_id,
                "message": f"Histórico atualizado no item #{work_item_id}"
            }, indent=2, ensure_ascii=False))
        else:
            print(json.dumps({
                "status": "error",
                "code": resp.status_code,
                "message": resp.text
            }, ensure_ascii=False))
            sys.exit(1)
    except Exception as e:
        print(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False))
        sys.exit(1)


def main():
    parser = argparse.ArgumentParser(description="Azure DevOps QA Client CLI")
    subparsers = parser.add_subparsers(dest="command", required=True)

    # Subcomando: get-story
    p_get = subparsers.add_parser("get-story", help="Consulta detalhes de uma User Story")
    p_get.add_argument("--id", required=True, help="ID do Work Item")

    # Subcomando: create-bug
    p_bug = subparsers.add_parser("create-bug", help="Cria um Bug com repro steps")
    p_bug.add_argument("--title", required=True, help="Título do Bug")
    p_bug.add_argument("--repro-file", required=True, help="Caminho do arquivo com os passos/HTML")
    p_bug.add_argument("--parent-id", help="ID da User Story pai para vínculo hierárquico")

    # Subcomando: create-test-case
    p_tc = subparsers.add_parser("create-test-case", help="Cria um Test Case com passos XML")
    p_tc.add_argument("--title", required=True, help="Título do Test Case")
    p_tc.add_argument("--steps-file", required=True, help="Caminho do arquivo contendo os passos Gherkin")
    p_tc.add_argument("--story-id", help="ID da User Story para vincular")
    p_tc.add_argument("--priority", default=1, type=int, help="Prioridade (1 a 4)")

    # Subcomando: add-comment
    p_cmt = subparsers.add_parser("add-comment", help="Adiciona comentário ao histórico")
    p_cmt.add_argument("--id", required=True, help="ID do Work Item")
    p_cmt.add_argument("--comment-file", required=True, help="Caminho do arquivo com conteúdo HTML")

    args = parser.parse_args()

    if args.command == "get-story":
        get_story(args.id)
    elif args.command == "create-bug":
        with open(args.repro_file, "r", encoding="utf-8") as f:
            conteudo = f.read()
        conteudo_html = conteudo.replace("\n", "<br>")
        create_bug(args.title, conteudo_html, parent_id=args.parent_id)
    elif args.command == "create-test-case":
        with open(args.steps_file, "r", encoding="utf-8") as f:
            passos = f.read()
        create_test_case(args.title, passos, story_id=args.story_id, priority=args.priority)
    elif args.command == "add-comment":
        with open(args.comment_file, "r", encoding="utf-8") as f:
            conteudo = f.read()
        conteudo_html = conteudo.replace("\n", "<br>")
        add_comment(args.id, conteudo_html)


if __name__ == "__main__":
    main()
