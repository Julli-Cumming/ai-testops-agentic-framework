# Tabela de Navegadores e Ambientes Web Homologados (TestOps QA)

Utilize os dados técnicos abaixo para testes e preenchimento de evidências e relatórios de defeitos na plataforma Web da FleetLub.

---

## 1. Navegador Padrão Homologado (Desktop)

* **Navegador:** Google Chrome
* **Versão do Navegador:** Versão estável mais recente (ex: 131.0.6778.86 Official Build 64-bit)
* **Resolução da Tela / Viewport:** 1920x1080 pixel (Desktop Full HD)
* **Sistema Operacional:** Windows 11 Pro - versão 23H2 (ou Windows 10 Pro)
* **User-Agent Padrão:**
  `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36`

---

## 2. Navegador Secundário 1 (Microsoft Edge)

* **Navegador:** Microsoft Edge
* **Versão do Navegador:** Versão estável mais recente (ex: 131.0.2903.86 Official Build 64-bit)
* **Resolução da Tela / Viewport:** 1920x1080 pixel
* **Sistema Operacional:** Windows 11 Pro
* **Motor:** Chromium

---

## 3. Navegador Secundário 2 (Mozilla Firefox)

* **Navegador:** Mozilla Firefox
* **Versão do Navegador:** Versão estável mais recente (ex: 133.0.3 64-bit)
* **Resolução da Tela / Viewport:** 1920x1080 pixel
* **Sistema Operacional:** Windows 11 Pro
* **Motor:** Gecko

---

## 4. Diretriz de Uso em Laudos de Bug TestOps QA

Ao preencher a seção `DADOS DO NAVEGADOR E AMBIENTE WEB` no template de Bug TestOps QA:
* Caso o teste seja executado no Google Chrome, use o bloco 1.
* Caso o teste seja executado no Edge ou Firefox, use os blocos correspondentes.
* **Padrão:** Se o usuário não especificar o navegador, adote sempre o **Google Chrome em 1920x1080**.
