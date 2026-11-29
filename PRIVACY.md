# Privacy policy

Effective date: November 29, 2026 · [Português](#política-de-privacidade) · [Español](#política-de-privacidad)

Better Browser is an open-source browser extension and MCP server that let an AI agent you choose operate tabs in your browser. The project has no servers, accounts, analytics, advertising or tracking. The developer does not receive any data from the extension.

## What the extension handles

When you pair the extension with an agent, it handles the following data only for tabs in that agent's **BetterBrowser** tab group:

- Page addresses, titles, visible text and form controls, when the agent reads a tab.
- Screenshots and short WebM recordings, when the agent asks for them.
- The values the agent types into form fields, when it fills out a form.

The extension does not read, capture or control tabs outside the agent's group.

## Where the data goes

The extension sends this data only to the bridge address set in its popup. By default that address is `ws://127.0.0.1:8717/browser`, which is your own computer. A bridge on another computer requires an encrypted `wss://` connection. The bridge passes the data to the MCP server, which hands it to your AI agent. The MCP server saves screenshots and recordings under `~/Downloads/BetterBrowser` on the computer where it runs, or in the directory set by `BETTER_BROWSER_ARTIFACT_DIR`.

Your AI agent may send what it receives to its model provider. That transfer is governed by the agent's and the provider's own privacy policies, not by this one.

## What the extension stores in your browser

- In `chrome.storage.local`: a random access token, the browser name and a random browser ID, the bridge address, the pause state, and a history of the last 200 actions (time, site origin, action and result).
- In `chrome.storage.session`: which tabs and tab groups belong to each agent conversation. The browser clears this when it closes.

This data stays in your browser profile. Click **Rotate token** in the extension to revoke every paired agent. Uninstall the extension to delete everything it stored.

## Sharing and use

The developer does not collect, sell, rent or share your data, and does not use it for advertising, creditworthiness or any purpose other than the browser control you request. The use of information received through Chrome extension APIs adheres to the [Chrome Web Store User Data Policy](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq), including the Limited Use requirements.

## Changes and contact

Changes to this policy are published in this file in the [project repository](https://github.com/redvulps/better-browser), with a new effective date. Send questions through [GitHub Issues](https://github.com/redvulps/better-browser/issues).

---

# Política de privacidade

Vigente desde 29 de novembro de 2026 · [English](#privacy-policy) · [Español](#política-de-privacidad)

O Better Browser é uma extensão de navegador e um servidor MCP de código aberto que permitem a um agente de IA escolhido por você operar abas do seu navegador. O projeto não tem servidores, contas, analytics, publicidade nem rastreamento. O desenvolvedor não recebe nenhum dado da extensão.

## O que a extensão manipula

Quando você pareia a extensão com um agente, ela manipula os dados abaixo apenas nas abas do grupo **BetterBrowser** desse agente:

- Endereços, títulos, texto visível e campos de formulário das páginas, quando o agente lê uma aba.
- Screenshots e gravações curtas em WebM, quando o agente pede.
- Os valores que o agente digita em campos, quando ele preenche um formulário.

A extensão não lê, não captura e não controla abas fora do grupo do agente.

## Para onde os dados vão

A extensão envia esses dados apenas para o endereço de ponte definido no popup. Por padrão, esse endereço é `ws://127.0.0.1:8717/browser`, ou seja, o seu próprio computador. Uma ponte em outro computador exige conexão criptografada `wss://`. A ponte repassa os dados ao servidor MCP, que os entrega ao seu agente de IA. O servidor MCP salva screenshots e gravações em `~/Downloads/BetterBrowser` no computador onde roda, ou no diretório definido em `BETTER_BROWSER_ARTIFACT_DIR`.

O seu agente de IA pode enviar o que recebe ao provedor do modelo. Essa transferência segue as políticas de privacidade do agente e do provedor, não esta.

## O que a extensão guarda no seu navegador

- Em `chrome.storage.local`: um token de acesso aleatório, o nome do navegador e um ID aleatório, o endereço da ponte, o estado de pausa e o histórico das últimas 200 ações (horário, origem do site, ação e resultado).
- Em `chrome.storage.session`: quais abas e grupos pertencem a cada conversa do agente. O navegador apaga isso ao fechar.

Esses dados ficam no seu perfil do navegador. Clique em **Renovar token** na extensão para revogar todos os agentes pareados. Desinstale a extensão para apagar tudo o que ela guardou.

## Compartilhamento e uso

O desenvolvedor não coleta, não vende, não aluga e não compartilha seus dados, e não os usa para publicidade, análise de crédito ou qualquer finalidade além do controle do navegador que você pede. O uso de informações recebidas pelas APIs de extensão do Chrome segue a [Política de Dados do Usuário da Chrome Web Store](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq), incluindo os requisitos de Uso Limitado.

## Mudanças e contato

Mudanças nesta política são publicadas neste arquivo no [repositório do projeto](https://github.com/redvulps/better-browser), com nova data de vigência. Envie dúvidas pelo [GitHub Issues](https://github.com/redvulps/better-browser/issues).

---

# Política de privacidad

Vigente desde el 29 de noviembre de 2026 · [English](#privacy-policy) · [Português](#política-de-privacidade)

Better Browser es una extensión de navegador y un servidor MCP de código abierto que permiten que un agente de IA que tú eliges maneje pestañas de tu navegador. El proyecto no tiene servidores, cuentas, analíticas, publicidad ni rastreo. El desarrollador no recibe ningún dato de la extensión.

## Qué datos maneja la extensión

Cuando emparejas la extensión con un agente, maneja los siguientes datos solo en las pestañas del grupo **BetterBrowser** de ese agente:

- Direcciones, títulos, texto visible y campos de formulario de las páginas, cuando el agente lee una pestaña.
- Capturas de pantalla y grabaciones cortas en WebM, cuando el agente las pide.
- Los valores que el agente escribe en los campos, cuando rellena un formulario.

La extensión no lee, no captura y no controla pestañas fuera del grupo del agente.

## Adónde van los datos

La extensión envía estos datos solo a la dirección de puente configurada en su ventana emergente. Por defecto, esa dirección es `ws://127.0.0.1:8717/browser`, es decir, tu propia computadora. Un puente en otra computadora requiere una conexión cifrada `wss://`. El puente pasa los datos al servidor MCP, que los entrega a tu agente de IA. El servidor MCP guarda las capturas y grabaciones en `~/Downloads/BetterBrowser` en la computadora donde se ejecuta, o en el directorio definido en `BETTER_BROWSER_ARTIFACT_DIR`.

Tu agente de IA puede enviar lo que recibe al proveedor del modelo. Esa transferencia se rige por las políticas de privacidad del agente y del proveedor, no por esta.

## Qué guarda la extensión en tu navegador

- En `chrome.storage.local`: un token de acceso aleatorio, el nombre del navegador y un ID aleatorio, la dirección del puente, el estado de pausa y un historial de las últimas 200 acciones (hora, origen del sitio, acción y resultado).
- En `chrome.storage.session`: qué pestañas y grupos pertenecen a cada conversación del agente. El navegador lo borra al cerrarse.

Estos datos se quedan en tu perfil del navegador. Haz clic en **Renovar token** en la extensión para revocar a todos los agentes emparejados. Desinstala la extensión para borrar todo lo que guardó.

## Uso y divulgación

El desarrollador no recopila, no vende, no alquila y no comparte tus datos, y no los usa para publicidad, evaluación crediticia ni ningún fin distinto del control del navegador que pides. El uso de la información recibida a través de las API de extensiones de Chrome cumple la [Política de Datos del Usuario de Chrome Web Store](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq), incluidos los requisitos de Uso Limitado.

## Cambios y contacto

Los cambios en esta política se publican en este archivo en el [repositorio del proyecto](https://github.com/redvulps/better-browser), con una nueva fecha de vigencia. Envía tus preguntas a través de [GitHub Issues](https://github.com/redvulps/better-browser/issues).
