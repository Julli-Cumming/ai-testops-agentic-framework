import os
import sys
import base64
import argparse
import requests
from dotenv import load_dotenv

# 1. Carrega as variáveis de ambiente do arquivo .env
load_dotenv()

JIRA_URL = (os.getenv("JIRA_URL") or "").rstrip("/")
JIRA_EMAIL = os.getenv("JIRA_EMAIL") or ""
JIRA_API_TOKEN = os.getenv("JIRA_API_TOKEN") or ""
JIRA_PROJECT_KEY = os.getenv("JIRA_PROJECT_KEY") or "FLUB"
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

# Tenta carregar o SDK oficial moderno google-genai
try:
    from google import genai
    from google.genai import types
    HAS_GENAI_SDK = True
except ImportError:
    HAS_GENAI_SDK = False


# =====================================================================
# FUNÇÕES AUXILIARES E DE CONFIGURAÇÃO
# =====================================================================

def obter_headers_jira(content_type="application/json"):
    """Monta o cabeçalho de autenticação para a API do Jira Cloud."""
    auth_str = f"{JIRA_EMAIL}:{JIRA_API_TOKEN}"
    auth_base64 = base64.b64encode(auth_str.encode()).decode()
    return {
        "Content-Type": content_type,
        "Accept": "application/json",
        "Authorization": f"Basic {auth_base64}"
    }


def carregar_prompt_gherkin():
    """Lê as instruções do sistema do agente especialista em Gherkin (.gemini/agents)."""
    caminho_script = os.path.dirname(os.path.abspath(__file__))
    candidatos = [
        os.path.join(caminho_script, "..", "..", ".gemini", "agents", "qa-gherkin-specialist.md"),
        os.path.join(caminho_script, "..", "Agentes", "qa-gherkin-agent.md")
    ]
    for c in candidatos:
        if os.path.exists(c):
            with open(c, "r", encoding="utf-8") as f:
                return f.read()
    raise FileNotFoundError("Agente de Gherkin não encontrado em .gemini/agents ou Automacoes/Agentes.")


def salvar_feature_local(story_key, cenarios_gherkin):
    """Salva os cenários gerados em um arquivo .feature na pasta do Playwright."""
    caminho_script = os.path.dirname(os.path.abspath(__file__))
    pasta_features = os.path.join(caminho_script, "..", "..", "Automacoes", "Playwright", "features")
    if not os.path.exists(pasta_features):
        pasta_features = os.path.join(caminho_script, "..", "Playwright", "features")
    os.makedirs(pasta_features, exist_ok=True)

    # Remove blocos de markdown (```gherkin ... ```) caso a IA tenha incluído
    texto_limpo = cenarios_gherkin.replace("```gherkin", "").replace("```", "").strip()

    nome_seguro = story_key.replace("/", "_").replace("\\", "_")
    caminho_arquivo = os.path.join(pasta_features, f"story-{nome_seguro}.feature")
    with open(caminho_arquivo, "w", encoding="utf-8") as f:
        f.write(texto_limpo)

    print(f"💾 Arquivo .feature salvo localmente em: {caminho_arquivo}")
    return caminho_arquivo


# =====================================================================
# INTEGRAÇÃO: LEITURA E GERAÇÃO DE CENÁRIOS (GEMINI + JIRA BOARD)
# =====================================================================

def buscar_historia_no_jira(story_key):
    """Busca o Título (Summary), Descrição e detalhes da User Story no Jira."""
    if not JIRA_URL or not JIRA_EMAIL or not JIRA_API_TOKEN:
        print("❌ Erro: Credenciais do Jira (JIRA_URL, JIRA_EMAIL, JIRA_API_TOKEN) não configuradas no .env.")
        return None

    url = f"{JIRA_URL}/rest/api/2/issue/{story_key}"
    headers = obter_headers_jira()

    try:
        response = requests.get(url, headers=headers, timeout=20)
        if response.status_code == 200:
            dados = response.json()
            fields = dados.get("fields", {})
            return {
                "key": story_key,
                "id": dados.get("id"),
                "titulo": fields.get("summary", "Sem título"),
                "descricao": fields.get("description", "Sem descrição."),
                "tipo": fields.get("issuetype", {}).get("name", "Story"),
                "status": fields.get("status", {}).get("name", "Unknown")
            }
        else:
            print(f"❌ Erro ao buscar a história {story_key} no Jira ({response.status_code}): {response.text}")
            return None
    except Exception as e:
        print(f"❌ Exceção ao consultar o Jira: {e}")
        return None


def gerar_cenarios_gherkin(dados_historia, contexto_extra=""):
    """Aciona o Gemini com o agente especialista para criar os cenários BDD."""
    if not GEMINI_API_KEY:
        raise ValueError("GEMINI_API_KEY não configurada no .env.")

    instrucoes_sistema = carregar_prompt_gherkin()

    prompt_usuario = f"""
Analise os dados da User Story abaixo e gere todos os cenários de teste em formato Gherkin (BDD):

* Chave da História no Jira: {dados_historia['key']}
* Título: {dados_historia['titulo']}
* Descrição: {dados_historia['descricao']}
* Observações Adicionais: {contexto_extra}
"""

    print("🤖 Gerando cenários Gherkin com o agente de QA...")

    if HAS_GENAI_SDK:
        client = genai.Client(api_key=GEMINI_API_KEY)
        config = types.GenerateContentConfig(
            system_instruction=instrucoes_sistema if instrucoes_sistema else None
        )
        resposta = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt_usuario,
            config=config
        )
        return resposta.text.strip()
    else:
        # Fallback via REST API oficial do Gemini
        url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={GEMINI_API_KEY}"
        headers = {"Content-Type": "application/json"}
        payload = {
            "contents": [{"parts": [{"text": prompt_usuario}]}]
        }
        if instrucoes_sistema:
            payload["systemInstruction"] = {"parts": [{"text": instrucoes_sistema}]}
        res = requests.post(url, headers=headers, json=payload, timeout=30)
        if res.status_code == 200:
            return res.json()["candidates"][0]["content"]["parts"][0]["text"].strip()
        else:
            raise RuntimeError(f"Erro na API do Gemini ({res.status_code}): {res.text}")


def comentar_cenarios_na_historia(story_key, cenarios_gherkin):
    """Adiciona um comentário formatado com os cenários Gherkin na User Story do Jira."""
    url = f"{JIRA_URL}/rest/api/2/issue/{story_key}/comment"
    headers = obter_headers_jira()

    corpo_comentario = (
        f"h3. ✅ Cenários de Teste (Gherkin BDD) - TestOps QA QA\n\n"
        f"{{code:title=Especificação BDD}}\n"
        f"{cenarios_gherkin}\n"
        f"{{code}}\n\n"
        f"*Registrado automaticamente pela esteira de automação para a demanda {story_key}.*"
    )

    payload = {"body": corpo_comentario}

    try:
        response = requests.post(url, headers=headers, json=payload, timeout=20)
        if response.status_code in [200, 201]:
            print(f"🎉 Cenários BDD comentados na História {story_key} com sucesso!")
            return True
        else:
            print(f"❌ Erro ao comentar na História {story_key} ({response.status_code}): {response.text}")
            return False
    except Exception as e:
        print(f"❌ Exceção ao comentar no Jira: {e}")
        return False


def vincular_issues_jira(inward_key, outward_key, tipo_link="Relates"):
    """Cria link de relacionamento entre duas issues no Jira."""
    url = f"{JIRA_URL}/rest/api/2/issueLink"
    headers = obter_headers_jira()
    payload = {
        "type": {"name": tipo_link},
        "inwardIssue": {"key": inward_key},
        "outwardIssue": {"key": outward_key}
    }
    try:
        res = requests.post(url, headers=headers, json=payload, timeout=15)
        return res.status_code in [200, 201]
    except Exception:
        return False


# =====================================================================
# INTEGRAÇÃO XRAY: TEST, TEST SET E TEST EXECUTION NO JIRA
# =====================================================================

def criar_estrutura_xray_no_jira(story_key, titulo_historia, cenarios_gherkin):
    """
    Cria a estrutura de testes no Jira/Xray:
    1. Test Set contendo no título o número e o título da história.
    2. Test Execution contendo no título o número e o título da história.
    3. Issue do tipo Test contendo os passos Gherkin.
    4. Vincula todos os itens à História.
    """
    url = f"{JIRA_URL}/rest/api/2/issue"
    headers = obter_headers_jira()

    # Nomenclatura obrigatória solicitada: sempre adicionar o número da história e o título
    titulo_base = f"US #{story_key} - {titulo_historia}"

    # 1. Cria Issue do tipo Test (Caso de Teste com passos BDD)
    test_type = os.getenv("JIRA_TEST_ISSUE_TYPE", "Test")
    payload_test = {
        "fields": {
            "project": {"key": JIRA_PROJECT_KEY},
            "summary": f"[Test] {titulo_base}",
            "description": f"h3. Cenários BDD / Cucumber\n\n{{code}}\n{cenarios_gherkin}\n{{code}}",
            "issuetype": {"name": test_type}
        }
    }
    res_test = requests.post(url, headers=headers, json=payload_test, timeout=20)
    test_key = None
    if res_test.status_code in [200, 201]:
        test_key = res_test.json().get("key")
        print(f"📋 Test Case criado no Jira: {test_key} ([Test] {titulo_base})")
        vincular_issues_jira(test_key, story_key)
    else:
        # Fallback caso o tipo 'Test' não esteja ativo
        payload_test["fields"]["issuetype"]["name"] = "Task"
        res_fb = requests.post(url, headers=headers, json=payload_test, timeout=20)
        if res_fb.status_code in [200, 201]:
            test_key = res_fb.json().get("key")
            print(f"📋 Test Case criado como Task: {test_key}")
            vincular_issues_jira(test_key, story_key)

    # 2. Cria Issue do tipo Test Set
    test_set_type = os.getenv("JIRA_TEST_SET_ISSUE_TYPE", "Test Set")
    payload_set = {
        "fields": {
            "project": {"key": JIRA_PROJECT_KEY},
            "summary": f"[Test Set] {titulo_base}",
            "description": f"Conjunto de Testes para homologação da demanda {story_key}.\n\n*História:* {titulo_historia}",
            "issuetype": {"name": test_set_type}
        }
    }
    res_set = requests.post(url, headers=headers, json=payload_set, timeout=20)
    test_set_key = None
    if res_set.status_code in [200, 201]:
        test_set_key = res_set.json().get("key")
        print(f"📦 Test Set criado no Jira: {test_set_key} ([Test Set] {titulo_base})")
        vincular_issues_jira(test_set_key, story_key)
        if test_key:
            vincular_issues_jira(test_set_key, test_key)
    else:
        print(f"⚠️ Aviso: Não foi possível criar Test Set ({res_set.status_code}): {res_set.text}")

    # 3. Cria Issue do tipo Test Execution
    test_exec_type = os.getenv("JIRA_TEST_EXECUTION_ISSUE_TYPE", "Test Execution")
    payload_exec = {
        "fields": {
            "project": {"key": JIRA_PROJECT_KEY},
            "summary": f"[Test Execution] {titulo_base}",
            "description": f"Rodada de Execução dos testes automatizados da demanda {story_key}.",
            "issuetype": {"name": test_exec_type}
        }
    }
    res_exec = requests.post(url, headers=headers, json=payload_exec, timeout=20)
    test_exec_key = None
    if res_exec.status_code in [200, 201]:
        test_exec_key = res_exec.json().get("key")
        print(f"🚀 Test Execution criada no Jira: {test_exec_key} ([Test Execution] {titulo_base})")
        vincular_issues_jira(test_exec_key, story_key)
        if test_set_key:
            vincular_issues_jira(test_exec_key, test_set_key)
    else:
        print(f"⚠️ Aviso: Não foi possível criar Test Execution ({res_exec.status_code}): {res_exec.text}")

    return {
        "test_key": test_key,
        "test_set_key": test_set_key,
        "test_exec_key": test_exec_key
    }


# =====================================================================
# FLUXO PRINCIPAL DE EXECUÇÃO
# =====================================================================

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Sincronizador Gherkin BDD & Jira / Xray (TestOps QA)")
    parser.add_argument("feature_path", nargs="?", help="Caminho opcional do arquivo de feature")
    parser.add_argument("--story-key", help="Chave da história no Jira (ex: LUB-101)")
    args = parser.parse_args()

    # Se invocado em modo autônomo pela esteira Robot com caminho de feature existente
    if args.feature_path and os.path.exists(args.feature_path):
        caminho_feat = args.feature_path
        with open(caminho_feat, "r", encoding="utf-8") as f:
            conteudo_feat = f.read()
        
        story_k = args.story_key or os.getenv("JIRA_DEFAULT_STORY_KEY") or f"{JIRA_PROJECT_KEY}-1"
        print(f"🔄 Sincronizando feature '{os.path.basename(caminho_feat)}' com Jira/Xray para demanda {story_k}...")
        
        historia = buscar_historia_no_jira(story_k)
        titulo_h = historia["titulo"] if historia else f"Demanda {story_k}"
        
        comentar_cenarios_na_historia(story_k, conteudo_feat)
        criar_estrutura_xray_no_jira(story_k, titulo_h, conteudo_feat)
        print("✅ Sincronização BDD com Jira finalizada!")
        sys.exit(0)

    # Modo Interativo CLI
    print("=== Execução do Agente de Cenários Gherkin & Jira Cloud / Xray ===")
    story_key = input("Digite a Chave da User Story no Jira (ex: LUB-101): ").strip().upper()

    if story_key:
        print(f"🔍 Buscando dados da História {story_key} no Jira...")
        historia = buscar_historia_no_jira(story_key)

        if historia:
            print(f"✅ História encontrada: {historia['titulo']}")
            obs = input("Deseja adicionar alguma regra extra ou observação? (Enter para pular): ").strip()

            # 1. Gera os cenários com o Gemini
            cenarios = gerar_cenarios_gherkin(historia, contexto_extra=obs)

            print("\n" + "=" * 50)
            print("CENÁRIOS GHERKIN GERADOS:")
            print("=" * 50)
            print(cenarios)
            print("=" * 50 + "\n")

            # 2. Salva localmente na pasta do Playwright para automação
            salvar_local = input("Deseja salvar o arquivo .feature localmente no Playwright? (s/n): ").strip().lower()
            if salvar_local == "s":
                salvar_feature_local(story_key, cenarios)

            # 3. Adiciona comentário com os cenários na História
            confirmar_hist = input(f"\nDeseja comentar esses cenários na História {story_key} no Jira? (s/n): ").strip().lower()
            if confirmar_hist == "s":
                comentar_cenarios_na_historia(story_key, cenarios)

            # 4. Cria estrutura Xray (Test, Test Set e Test Execution)
            vincular_xray = input("\nDeseja criar Test Set e Test Execution vinculados no Jira/Xray? (s/n): ").strip().lower()
            if vincular_xray == "s":
                criar_estrutura_xray_no_jira(story_key, historia['titulo'], cenarios)
