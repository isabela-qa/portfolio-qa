# Bug Report 03 — Nome do produto incorreto ao abrir a página de detalhes 

* **ID:** BUG-003
* **Severidade:** Média (gera confusão e pode induzir à compra do item errado)
* **Prioridade:** Alta
* **Status:** Aberto
* **Ambiente:** Google Chrome (Desktop) | Usuário: `problem_user`

## Descrição
Ao clicar no nome ou na imagem de determinados produtos na vitrine do catálogo, a página de detalhes aberta exibe um produto diferente do que foi selecionado.

## Passos para reproduzir
1. Acessar `https://www.saucedemo.com/`.
2. Fazer login com `problem_user` / `secret_sauce`.
3. Na página de produtos (`/inventory.html`), clicar no título ou na imagem de um produto (ex: *Sauce Labs Backpack*).
4. Observar o nome, a descrição e a imagem exibidos na página de detalhes do item.
   
## Resultado esperado
A página de detalhes deve exibir o mesmo nome, imagem, descrição e preço do produto clicado na vitrine.

## Resultado obtido
O sistema redireciona para a página de detalhes de um produto diferente do selecionado (ao clicar em um item, abre outro nome/descrição na tela).
