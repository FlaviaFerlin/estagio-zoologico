# 🦁 Zoológico – Sistema de Gerenciamento  
Aplicação completa desenvolvida para o **Desafio de Estágio**, contendo:

- **Backend** em .NET 8  
- **Frontend** em React  
- **Banco de Dados** SQLite  
- **PDF Automático** usando QuestPDF  
- CRUD completo de **Animais** e **Cuidados**

---

## 🚀 Tecnologias Utilizadas

### **Backend (.NET 8 Web API)**
- ASP.NET Core Web API  
- Entity Framework Core  
- SQLite  
- QuestPDF (geração de PDF automático)  
- CORS habilitado para o frontend  

### **Frontend (React)**
- React + JavaScript  
- React Router  
- Fetch API  
- Estilização simples e responsiva  
- Imagens automáticas de acordo com a espécie  

---

## 📌 Funcionalidades Principais

### 🐾 **Animais**
- Listar animais  
- Visualizar detalhes  
- Criar novo animal  
- Editar animal  
- Excluir animal  
- Gerar PDF com ficha do animal  
- Imagem automática baseada na espécie:
  - Leão  
  - Tigre  
  - Girafa  
  - Zebra  

### 🩺 **Cuidados**
- Listar cuidados  
- Criar cuidado  
- Editar cuidado  
- Excluir cuidado  

---

## 📁 Estrutura do Projeto

### **Backend (/ZooApi)**  

ZooApi/
├── Controllers/
│ ├── AnimaisController.cs
│ └── CuidadosController.cs
├── Data/
│ └── ZooContext.cs
├── Migrations/
├── Models/
│ ├── Animal.cs
│ └── Cuidado.cs
├── appsettings.json
├── Program.cs
├── Zoo.db

### **Frontend (/zoo-frontend)**  

public/
├── images/
│ ├── leao.webp
│ ├── tigre.jpg
│ ├── girafa.webp
│ └── zebra.jpg

src/
├── pages/
│ ├── AnimalsList.jsx
│ ├── AnimalDetails.jsx
│ ├── CreateAnimal.jsx
│ ├── EditAnimal.jsx
│ ├── CareList.jsx
│ ├── CreateCare.jsx
│ └── EditarCuidado.jsx
├── components/
│ └── Navbar.jsx
├── App.js
├── index.js
└── styles.css

---

## 🛠 Como Rodar o Projeto

### 🔵 **1. Backend (.NET 8)**

```sh
cd ZooApi
dotnet restore
dotnet ef database update
dotnet run
```

➡️ O backend rodará em: **http://localhost:5000**

---

### 🔵 **2. Frontend (React)**

```sh
cd zoo-frontend
npm install
npm start
```

➡️ O frontend rodará em: **http://localhost:3000**

---

## 📄 Geração de PDF

O sistema gera automaticamente um PDF contendo:

- **Nome**
- **Espécie**
- **Habitat**
- **País de Origem**
- **Descrição**

📌 **Endpoint utilizado:**

```
GET /api/Animais/{id}/pdf
```

---

## 🧩 Banco de Dados

- **SQLite**
- Arquivo: **Zoo.db**
- Gerado automaticamente via **migrations do Entity Framework**

---

## 📦 Requisitos Atendidos

✔ CRUD completo de Animais  
✔ CRUD completo de Cuidados  
✔ Relacionamento Animal ↔ Cuidados  
✔ Geração automática de PDF  
✔ Imagens automáticas por espécie  
✔ API organizada seguindo boas práticas  
✔ Frontend completo e funcional  
✔ README detalhado  

---

## 👩‍💻 Desenvolvido por

**Flávia Ferlin**  
*Projeto criado para o Desafio de Estágio – 2025.*
