# CRUD User API — NodeJS + PostgreSQL + Docker + Sequelize

Este é um projeto autoral de uma API RESTful para gerenciamento de usuários, construída com **NodeJS**, **Express**, **Sequelize** e **PostgreSQL**, rodando em um ambiente Docker.  
A API segue o modelo de arquitetura MVC e inclui tratamento de erros e validações para garantir entradas corretas e respostas consistentes.

---

## Endpoints Implementados

| Método | Rota                      | Descrição                    |
| ------ | ------------------------- | ---------------------------- |
| POST   | `/usuarios/cadastro`      | Cria um novo usuário         |
| GET    | `/usuarios/todos`         | Retorna todos os usuários    |
| GET    | `/usuarios/:id`           | Retorna um usuário pelo ID   |
| PUT    | `/usuarios/atualizar/:id` | Atualiza dados de um usuário |
| DELETE | `/usuarios/deletar/:id`   | Deleta um usuário            |

---

## Principais Tecnologias

Node.js • Express • PostgreSQL • Sequelize • Docker • Nodemon

---

## Validações e Tratamento de Erros Implementados

A API possui diversas verificações, incluindo:

- Verificação de campos obrigatórios (`name`, `age`, `email`)
- Validação de email e idade numérica
- Prevenção de criação com email duplicado
- Mensagem específica para ID não encontrado
- Bloqueio de atualizações quando o valor enviado é igual ao atual
- Verificação de tipo de variável durante atualizações
- Retorno quando não há usuários cadastrados em uma requisição na rota /usuarios/todos

---

## Rodando com Docker (PostgreSQL)

Este projeto utiliza apenas um container para o banco de dados.  
O backend roda localmente na porta **3000**.

### `docker-compose.yml`

```yaml
version: "3.9"

services:
  postgres:
    image: postgres:15
    container_name: postgres-lucas-cruz
    restart: always
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: userdb
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

---

## Como rodar o projeto:

1. Subir o banco de dados

- docker compose up -d

2. Instalar dependências

- npm install

3. Rodar o servidor (modo desenvolvimento)

- npm run dev

A API ficará disponível em:
http://localhost:3000

## Estrutura do Projeto (simplificada)

src/ <br>
--controllers/ <br>
----UserController.js <br>
--models/ <br>
----User.js <br>
--config/ <br>
----database.js <br>
--database/ <br>
----migrations/ <br>
index.js <br>
docker-compose.yml <br>

## Testando a API

Você pode testar usando Insomnia, Postman ou qualquer cliente HTTP.

Exemplo de criação de usuário:

{ <br>
"name": "Lucas", <br>
"age": 28, <br>
"email": "lucas@gmail.com" <br>
}
