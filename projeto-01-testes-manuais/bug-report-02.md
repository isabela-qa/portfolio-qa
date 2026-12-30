# Bug Report 02 — Botão "Add to cart" não adiciona determinados produtos ao carrinho

* **ID:** BUG-002
* **Severidade:** Alta (impede o usuário de concluir a compra de alguns itens)
* **Prioridade:** Alta
* **Status:** Aberto
* **Ambiente:** Google Chrome (Desktop) | Usuário: `problem_user`

## Descrição
Ao tentar adicionar alguns produtos específicos ao carrinho (ex: *Sauce Labs Bolt T-Shirt*), o botão não responde o contador do carrinho não é atualizado.

## Passos para reproduzir
1. Acessar `https://www.saucedemo.com/`.
2. Fazer login com `problem_user` / `secret_sauce`.
3. Na página de produtos (`/inventory.html`), clicar em **Add to cart** em diferentes itens (como *Sauce Labs Bolt T-Shirt*)..
4. Observar o ícone do carrinho no canto superior direito. 

## Resultado esperado
O botão deve mudar para **Remove** e o contador do carrinho deve incrementar para cada produto adicionado. 

## Resultado obtido
Para os produtos afetados, o botão permanece como **Add to cart** e o item não é incluído no carrinho. 
