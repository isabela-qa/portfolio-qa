# Projeto 02 — Testes de API (JSONPlaceholder)

## 1. Objetivo
Validar os principais métodos HTTP (`GET`, `POST`, `PUT` e `DELETE`) em uma API REST pública, verificando códigos de status, estrutura do JSON retornado e comportamento esperado para cada operação.

* **API alvo:** [JSONPlaceholder](https://jsonplaceholder.typicode.com)
* **Endpoint testado:** `/posts`
* **Ferramenta:** Postman / Insomnia (ou extensão Thunder Client no VS Code)

---

## 2. Cenários de Teste

### CT01 — Listar todos os posts (`GET`)
* **Requisição:** `GET https://jsonplaceholder.typicode.com/posts`
* **Resultado esperado:**
  * Status code: `200 OK`
  * Retornar uma lista (array) com 100 posts.
  * Cada item deve conter os campos: `userId`, `id`, `title` e `body`.

### CT02 — Buscar um post inexistente (`GET`)
* **Requisição:** `GET https://jsonplaceholder.typicode.com/posts/99999`
* **Resultado esperado:**
  * Status code: `404 Not Found`
  * Corpo da resposta vazio (`{}`).

### CT03 — Criar um novo post (`POST`)
* **Requisição:** `POST https://jsonplaceholder.typicode.com/posts`
* **Body (JSON):**
```json
{
  "title": "Teste de QA",
  "body": "Criando um post via API",
  "userId": 1
}
```
* **Resultado esperado:**
  * Status code: `201 Created`
  * Retornar o objeto criado contendo um novo `id` (`101`).

### CT04 — Atualizar um post (`PUT`)
* **Requisição:** `PUT https://jsonplaceholder.typicode.com/posts/1`
* **Body (JSON):**
```json
{
  "id": 1,
  "title": "Título atualizado",
  "body": "Conteúdo atualizado via teste de API",
  "userId": 1
}
```
* **Resultado esperado:**
  * Status code: `200 OK`
  * Retornar o JSON com os dados atualizados.

### CT05 — Remover um post (`DELETE`)
* **Requisição:** `DELETE https://jsonplaceholder.typicode.com/posts/1`
* **Resultado esperado:**
  * Status code: `200 OK`
