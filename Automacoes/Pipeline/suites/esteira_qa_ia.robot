*** Settings ***
Documentation    Esteira de IA da Sofist - Orquestração BDD Web, Execução Playwright e Auditoria de Bugs (TechLub Lubrificantes).
Library          BuiltIn
Library          OperatingSystem
Library          ../libraries/GeminiLibrary.py

*** Variables ***
# Identificadores de Agentes de IA Nativos (.gemini/agents/)
${GHERKIN_AGENT}              qa-gherkin-specialist.md
${BUG_AUDITOR_AGENT}          qa-bug-auditor.md

# Caminhos canônicos dos arquivos de Feature do Playwright (EnergyCorp Lubrificantes)
${PATH_TECHLUB_BUSCA}          Automacoes/Playwright/features/techlub_busca_placa.feature
${PATH_TECHLUB_AGENDA}         Automacoes/Playwright/features/techlub_agendamento.feature
${PATH_TECHLUB_CHECKOUT}       Automacoes/Playwright/features/techlub_checkout.feature
${PATH_CIF_OPCAO_B}           Automacoes/Playwright/features/agendamento_transporte_pos_pedido.feature

# Variáveis dinâmicas para transporte de artefatos de falha
${ULTIMA_FALHA_LOG}           ${EMPTY}
${ULTIMA_FALHA_SCREENSHOT}    ${None}

*** Test Cases ***
Fluxo 1 - Geração, Auditoria e Sincronização BDD Web (TechLub Recomendação de Óleo)
    [Documentation]    Gera cenário BDD no padrão Sofist para busca por placa e agendamento TechLub, realiza auditoria técnica e sincroniza com o Jira Cloud e Xray.
    [Tags]             EsteiraReal    BDD    TechLubWeb

    # 1. Geração do cenário no padrão Sofist via Agente Especialista Web
    ${prompt}=         Set Variable    Gere um cenário de teste funcional [C] e um de regressão [R] para a jornada de Busca de Lubrificante por Placa do Veículo e Agendamento de Troca com o Checklist de 18 Itens no portal Web da TechLub.
    ${cenario}=        Chamar Gemini Com Agente    ${GHERKIN_AGENT}    ${prompt}

    # 2. Persistência do cenário BDD no diretório oficial do Playwright
    Salvar Cenario Feature    ${PATH_TECHLUB_BUSCA}    ${cenario}

    # 3. Auditoria de conformidade técnica do Gherkin gerado contra os padrões Sofist Web
    ${laudo}=          Auditar Cenario Gherkin    ${cenario}    ${BUG_AUDITOR_AGENT}
    Log To Console     \n======================================================
    Log To Console     📋 LAUDO DE AUDITORIA DO AGENTE SOFIST (TechLub Web):
    Log To Console     ======================================================
    Log To Console     ${laudo}
    Log To Console     ======================================================

    # 4. Sincronização determinística com o Jira Board e Xray
    Acionar Sincronizador Gherkin    ${PATH_TECHLUB_BUSCA}

Fluxo 2 - Execução Real E2E Playwright Desktop com Tratamento Inteligente de Falhas
    [Documentation]    Executa o teste real do Playwright no navegador desktop e, em caso de quebra, aciona o Agente de Bug Web com logs e capturas de tela.
    [Tags]             EsteiraReal    Playwright    E2E    WebDesktop
    [Teardown]         Tratar Falhas No Teardown

    # Dispara a execução real do Playwright em TypeScript
    ${resultado}=      Executar Teste Playwright    tests/cadastro.spec.ts    timeout_segundos=60

    # Se o Playwright falhou, armazena os dados reais para a autópsia da IA
    IF    $resultado.get('status') == 'FAIL'
        Set Suite Variable    ${ULTIMA_FALHA_LOG}           ${resultado}[output]
        Set Suite Variable    ${ULTIMA_FALHA_SCREENSHOT}    ${resultado}[screenshot]
        Fail    Falha detectada durante execução do teste Playwright Desktop: ${resultado}[spec]
    END

Fluxo 3 - Execução E2E Agendamento Logístico de Lubrificantes - Transporte Pós-Pedido (Web & Mobile)
    [Documentation]    Executa o teste E2E do fluxo de agendamento de transporte pós-pedido com validação de placa e janela de atendimento.
    [Tags]             EsteiraReal    Playwright    E2E    B2B    Logistica    Lubrificantes
    [Teardown]         Tratar Falhas No Teardown

    # Dispara a execução real da spec de agendamento de transporte
    ${resultado}=      Executar Teste Playwright    tests/agendamento_transporte_pos_pedido.spec.ts    timeout_segundos=60

    IF    $resultado.get('status') == 'FAIL'
        Set Suite Variable    ${ULTIMA_FALHA_LOG}           ${resultado}[output]
        Set Suite Variable    ${ULTIMA_FALHA_SCREENSHOT}    ${resultado}[screenshot]
        Fail    Falha detectada na jornada CIF de Lubrificantes Opção B: ${resultado}[spec]
    END

*** Keywords ***
Tratar Falhas No Teardown
    IF    $TEST_STATUS == 'FAIL'
        Log To Console    \n[TEARDOWN] Teste falhou. Disparando Agente Auditor de Bugs Sofist Web...
        Sleep             2s
        ${log}=           Set Variable If    "${ULTIMA_FALHA_LOG}" != ""    ${ULTIMA_FALHA_LOG}    ${TEST_MESSAGE}
        ${evidencia}=     Set Variable If    "${ULTIMA_FALHA_SCREENSHOT}" != "${None}"    ${ULTIMA_FALHA_SCREENSHOT}    ${None}
        Analisar E Reportar Bug    ${log}    ${TEST_NAME}    ${evidencia}
    END
