import os
import sys
import time
import base64
import requests
from dotenv import load_dotenv

# 1. Carrega as variáveis de ambiente do arquivo .env
load_dotenv()

JIRA_URL = (os.getenv("JIRA_URL") or "").rstrip("/")
JIRA_EMAIL = os.getenv("JIRA_EMAIL") or ""
JIRA_API_TOKEN = os.getenv("JIRA_API_TOKEN") or ""
JIRA_PROJECT_KEY = os.getenv("JIRA_PROJECT_KEY") or "FLUB"
JIRA_BUG_ISSUE_TYPE = os.getenv("JIRA_BUG_ISSUE_TYPE") or "Bug"
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

# Tenta carregar o SDK oficial moderno google-genai
try:
    from google import genai
    from google.genai import types
    HAS_GENAI_SDK = True
except ImportError:
    HAS_GENAI_SDK = False


def obter_headers_jira(content_type="application/json"):
    """Monta o cabeçalho de autenticação Basic para a API do Jira Cloud."""
    auth_str = f"{JIRA_EMAIL}:{JIRA_API_TOKEN}"
    auth_base64 = base64.b64encode(auth_str.encode()).decode()
    return {
        "Content-Type": content_type,
        "Accept": "application/json",
        "Authorization": f"Basic {auth_base64}"
    }


def carregar_prompt_agente():
    """Lê as instruções do sistema do agente especialista em bugs (.gemini/agents)."""
    caminho_script = os.path.dirname(os.path.abspath(__file__))
    candidatos = [
        os.path.join(caminho_script, "..", "..", ".gemini", "agents", "qa-bug-auditor.md"),
        os.path.join(caminho_script, "..", "Agentes", "qa-bug-agent.md")
    ]
    for c in candidatos:
        if os.path.exists(c):
            with open(c, "r", encoding="utf-8") as f:
                return f.read()
    raise FileNotFoundError("Agente de Bug Auditor não encontrado em .gemini/agents ou Automacoes/Agentes.")


def gerar_relatorio_bug_multimodal(prompt_execucao, caminho_midia=None):
    """
    Envia o prompt junto com imagens (.png, .jpg) ou vídeos (.mp4) para o Gemini.
    """
    if not GEMINI_API_KEY:
        raise ValueError("GEMINI_API_KEY não configurada no .env.")

    instrucoes_sistema = carregar_prompt_agente()

    if HAS_GENAI_SDK:
        client = genai.Client(api_key=GEMINI_API_KEY)
        conteudo_para_enviar = []

        if caminho_midia and os.path.exists(caminho_midia):
            print(f"📦 Enviando evidência: {os.path.basename(caminho_midia)}...")
            arquivo_evidencia = client.files.upload(file=caminho_midia)

            if caminho_midia.lower().endswith((".mp4", ".mov", ".avi")):
                print("⏳ Processando vídeo no Gemini...")
                while arquivo_evidencia.state == "PROCESSING":
                    time.sleep(2)
                    arquivo_evidencia = client.files.get(name=arquivo_evidencia.name)

                if arquivo_evidencia.state == "FAILED":
                    raise ValueError("❌ Falha no processamento do vídeo pelo Gemini.")

            conteudo_para_enviar.append(arquivo_evidencia)
            print("✅ Evidência carregada com sucesso!")

        conteudo_para_enviar.append(prompt_execucao)

        print("🤖 Analisando evidências e gerando relatório no padrão TestOps QA...")
        config = types.GenerateContentConfig(
            system_instruction=instrucoes_sistema if instrucoes_sistema else None
        )
        resposta = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=conteudo_para_enviar,
            config=config
        )
        return resposta.text.strip()
    else:
        # Fallback via REST API oficial do Gemini
        url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={GEMINI_API_KEY}"
        headers = {"Content-Type": "application/json"}
        payload = {
            "contents": [{"parts": [{"text": prompt_execucao}]}]
        }
        if instrucoes_sistema:
            payload["systemInstruction"] = {"parts": [{"text": instrucoes_sistema}]}
        res = requests.post(url, headers=headers, json=payload, timeout=30)
        if res.status_code == 200:
            return res.json()["candidates"][0]["content"]["parts"][0]["text"].strip()
        else:
            raise RuntimeError(f"Erro na API do Gemini ({res.status_code}): {res.text}")


def criar_bug_no_jira(relatorio_completo, parent_key=None, issue_type=None):
    """Extrai o título e registra o Bug no Jira Cloud (Story Bug / BUG / Erro)."""
    if not JIRA_URL or not JIRA_EMAIL or not JIRA_API_TOKEN:
        print("❌ Erro: Credenciais do Jira (JIRA_URL, JIRA_EMAIL, JIRA_API_TOKEN) não configuradas no .env.")
        return None

    linhas = relatorio_completo.split("\n")
    titulo = linhas[0].strip()
    corpo_laudo = "\n".join(linhas[1:]).strip()

    tipo_escolhido = issue_type or JIRA_BUG_ISSUE_TYPE

    # Formatação descritiva compatível com visualização rica do Jira
    descricao = (
        f"{corpo_laudo}\n\n"
        f"----\n"
        f"*Origem:* Automação Web TestOps QA (Playwright + IA)\n"
    )
    if parent_key:
        descricao += f"*História de Origem:* [{parent_key}|{JIRA_URL}/browse/{parent_key}]\n"

    url = f"{JIRA_URL}/rest/api/2/issue"
    headers = obter_headers_jira()

    payload = {
        "fields": {
            "project": {"key": JIRA_PROJECT_KEY},
            "summary": titulo,
            "description": descricao,
            "issuetype": {"name": tipo_escolhido}
        }
    }

    try:
        response = requests.post(url, headers=headers, json=payload, timeout=20)
        if response.status_code in [200, 201]:
            bug_key = response.json().get("key")
            print(f"\n🎉 Bug criado com sucesso no Jira! Key: {bug_key}")
            print(f"📌 Título: {titulo}")
            print(f"🏷️ Tipo: {tipo_escolhido}")
            print(f"🔗 Link: {JIRA_URL}/browse/{bug_key}")

            # Se vinculada a uma história, cria o link entre as issues
            if parent_key:
                link_url = f"{JIRA_URL}/rest/api/2/issueLink"
                link_payload = {
                    "type": {"name": "Relates"},
                    "inwardIssue": {"key": bug_key},
                    "outwardIssue": {"key": parent_key}
                }
                requests.post(link_url, headers=headers, json=link_payload, timeout=15)
                print(f"🔗 Bug vinculado à História {parent_key} com sucesso!")

            return bug_key
        else:
            print(f"\n❌ Erro ao criar bug no Jira ({response.status_code}): {response.text}")
            return None
    except Exception as e:
        print(f"\n❌ Exceção na conexão com o Jira: {e}")
        return None


if __name__ == "__main__":
    print("=== Execução do Agente de Abertura de BUGs no Jira (TestOps QA) ===")
    relato = input("Descreva resumidamente o problema ocorrido: ")
    caminho_anexo = input("Caminho do arquivo de imagem ou vídeo (ou pressione Enter para pular): ").strip()

    if caminho_anexo == "":
        caminho_anexo = None

    prompt_execucao = f"""
Abaixo estão os dados da falha coletados durante o teste.
Analise as informações técnicas e mídias anexadas e elabore o relatório de BUG completo no padrão TestOps QA:

* Descrição Informal: {relato}
"""

    relatorio = gerar_relatorio_bug_multimodal(prompt_execucao, caminho_midia=caminho_anexo)

    print("\n" + "="*40)
    print("RELATÓRIO GERADO:")
    print("="*40)
    print(relatorio)
    print("="*40 + "\n")

    confirmar = input("Deseja criar este Bug no Jira agora? (s/n): ")
    if confirmar.lower() == "s":
        parent = input("Informe a chave da História de origem no Jira (ex: LUB-101, ou Enter para pular): ").strip()
        parent_key = parent if parent else None
        
        print("\nEscolha o tipo de issue para o Bug:")
        print("1. Story Bug (Padrão para Homologação)")
        print("2. BUG (Produção / PRD)")
        print("3. Erro (Release / Regressivo)")
        opcao_tipo = input("Opção (1/2/3, Enter para padrão): ").strip()
        
        mapeamento_tipos = {
            "1": "Story Bug",
            "2": "BUG",
            "3": "Erro"
        }
        tipo_final = mapeamento_tipos.get(opcao_tipo, JIRA_BUG_ISSUE_TYPE)

        criar_bug_no_jira(relatorio, parent_key=parent_key, issue_type=tipo_final)
