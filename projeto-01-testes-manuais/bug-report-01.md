# Bug Report 01 — Imagens incorretas na listagem de produtos

* **ID:** BUG-001
* **Severidade:** Média (prejudica a experiência e a identificação visual do produto)
* **Prioridade:** Alta
* **Status:** Aberto
* **Ambiente:** Google Chrome (Desktop) | Usuário: `problem_user`

## Descrição
Ao realizar login com o usuário `problem_user`, todos os produtos exibidos no catálogo apresentam a mesma imagem incorreta 
(foto de um cachorro), em vez da foto correspondente a cada item.

## Passos para reproduzir
1. Acessar `https://www.saucedemo.com/`.
2. Preencher o campo **Username** com `problem_user`.
3. Preencher o campo **Password** com `secret_sauce`.
4. Clicar no botão **Login**.
5. Observar as imagens dos produtos na página `/inventory.html`.

## Resultado esperado
Cada produto deve exibir sua própria imagem correspondente (mochila, lanterna de bicicleta, camiseta, etc.).

## Resultado obtido
Todos os itens do catálogo exibem a mesma imagem incorreta de um cachorro (`sl-404.jpg`).
