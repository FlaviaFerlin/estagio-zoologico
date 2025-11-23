# Zoológico – Sistema de Gerenciamento

Este projeto foi desenvolvido como parte de um **desafio de estágio**. É um sistema completo para gerenciamento de animais em zoológico, com backend em .NET e frontend em React.

---

## 📚 Tecnologias

- **Backend:** .NET 6  
- **Banco de dados:** SQLite  
- **Geração de PDF:** QuestPDF  
- **Frontend:** React (CRA)  
- **Roteamento:** React Router  
- **Swagger:** Para documentação da API  

---

## 🚀 Como rodar localmente

### Backend
1. Vá para a pasta `ZooApi`  
2. Rode `dotnet restore`  
3. Rode `dotnet build`  
4. Rode `dotnet run`  
5. A API estará disponível em `http://localhost:5000` (ou na porta configurada)

### Frontend
1. Vá para a pasta `zoo-frontend`  
2. Rode `npm install`  
3. Rode `npm start`  
4. A aplicação será aberta em `http://localhost:3000`

---

## 📦 Rotas principais da API

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/Animais` | Lista todos os animais |
| GET | `/api/Animais/{id}` | Retorna os dados de um animal específico |
| POST | `/api/Animais` | Cria um novo animal |
| PUT | `/api/Animais/{id}` | Atualiza os dados de um animal |
| DELETE | `/api/Animais/{id}` | Exclui um animal |
| GET | `/api/Animais/{id}/pdf` | Retorna um PDF com a ficha do animal |

---

## 📸 Prints da aplicação

Aqui você pode adicionar capturas das telas:

- Lista de animais  
- Formulário de cadastro  
- Página de detalhes  
- Tela de cuidados  

---

## 🧪 Testes

Você pode usar o **Swagger** para testar a API:

1. Com a API rodando, acesse `http://localhost:5000/swagger/index.html`  
2. Faça chamadas para os endpoints /api/Animais e /api/Cuidados  

---

## 📝 Licença

Este projeto está licenciado sob a **MIT License**.

---

Desenvolvido por [Flavia Ferlin](https://github.com/FlaviaFerlin).

