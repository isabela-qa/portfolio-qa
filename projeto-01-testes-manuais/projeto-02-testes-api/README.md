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
