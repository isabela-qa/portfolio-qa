# Projeto 03 — Automação Web com Cypress (JavaScript)

Automação dos cenários críticos de login do [SauceDemo](https://www.saucedemo.com/) utilizando Cypress.

## Cenários automatizados
* Login com sucesso (`standard_user`).
* Validação de erro para usuário bloqueado (`locked_out_user`).

## Como rodar localmente
1. Instale o Node.js.
2. Na pasta do projeto, execute `npm init -y` e depois `npm install cypress --save-dev`.
3. Rode `npx cypress open` para abrir a interface do Cypress e executar o arquivo `login.cy.js`.
