# 🎬 Projeto Final - Gestor de Filmes (Frontend React)

![React](https://img.shields.io/badge/React-18.2.0-blue?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.2.0-purple?style=for-the-badge&logo=vite)
![Axios](https://img.shields.io/badge/Axios-1.6.8-green?style=for-the-badge&logo=axios)
![GitHub](https://img.shields.io/badge/GitHub-Repositório-black?style=for-the-badge&logo=github)

Este é o **Frontend** (Interface do Utilizador) do projeto final da disciplina de Frameworks Web. Esta aplicação foi desenvolvida em **React** (com Vite) e consome uma API Backend (feita em Express.js) para realizar um CRUD (Criar, Ler, Atualizar, Deletar) de filmes e atores.

O projeto segue os mockups e requisitos definidos no documento de trabalho, incluindo a navegação entre páginas e a gestão de um relacionamento Muitos-para-Muitos (Filmes e Atores).

---

## 📸 Vistas da Aplicação

Aqui estão algumas capturas de ecrã do sistema em funcionamento:

**Página Principal (Listar Filmes):**
* Mostra a tabela de filmes e as operações.

*(**COLA A TUA IMAGEM DA TABELA AQUI**)*
*Ex: `![Tabela de Filmes](https://github.com/Humberto-Henrique-Medeiros/Projeto-Filmes-Frontend/blob/main/screenshot-tabela.png?raw=true`)*

**Página de Cadastro (Inserir Filme):**
* Mostra o formulário para criar um novo filme.

*(**COLA A TUA IMAGEM DO FORMULÁRIO AQUI**)*
*Ex: `![Formulário de Cadastro](https://github.com/Humberto-Henrique-Medeiros/Projeto-Filmes-Frontend/blob/main/screenshot-cadastro.png?raw=true`)*

---

## ✨ Funcionalidades

* **Listar Filmes:** A página inicial exibe uma tabela com todos os filmes do banco de dados.
* **Relação N:M:** A tabela "resolve" os IDs dos atores (graças ao `.populate()` do backend) e mostra os seus nomes.
* **Criar Filmes:** Um formulário na página `/cadastrar` permite adicionar novos filmes.
* **Deletar Filmes:** O botão "Remover" na tabela apaga o filme do banco de dados (após confirmação).
* **Atualizar Filmes:** O botão "Alterar" leva a um formulário pré-preenchido (`/alterar/:id`) para editar os dados de um filme existente.
* **Navegação:** O site conta com um menu de navegação fixo (Header) e utiliza o `react-router-dom` para gerir as páginas.

---

## 🛠️ Tecnologias Utilizadas

* **React (Vite):** Biblioteca principal para a construção da interface do utilizador.
* **React Hooks:** `useState` (para gerir o estado dos formulários e listas) e `useEffect` (para buscar dados na API assim que a página carrega).
* **React Router DOM:** Para a navegação e gestão das rotas (ex: `/`, `/cadastrar`, `/alterar/:id`).
* **Axios:** Para fazer as chamadas HTTP (GET, POST, PUT, DELETE) para a API do backend.

---

## 🚀 Como Executar o Projeto (MUITO IMPORTANTE)

Este projeto é uma arquitetura "separada" (Frontend + Backend). Para o site funcionar, precisas ter os **DOIS** servidores a rodar ao mesmo tempo.

### 1. Pré-requisitos

* Ter o [Node.js](https://nodejs.org/en/) (versão 18 ou superior) instalado.
* Ter o **Repositório Backend** (`api-filmes-back`) configurado com o ficheiro `.env` e ligado ao MongoDB Atlas (vê o `README.md` do backend para instruções).

### 2. Passo a Passo

1.  **Terminal 1: Rodar o Backend**
    * (Assume-se que já tens o backend noutra pasta)
    * Navega até à pasta do teu backend e liga-o:
    ```bash
    cd C:\Faculdade\api-filmes-back
    npm run dev
    ```
    *(Espera até veres `Servidor rodando na porta 4000` e `Conectado ao MongoDB!`)*

2.  **Terminal 2: Rodar o Frontend**
    * Abre um **novo terminal**.
    * **Clona este repositório:**
    ```bash
    git clone [https://github.com/Humberto-Henrique-Medeiros/Projeto-Filmes-Frontend.git](https://github.com/Humberto-Henrique-Medeiros/Projeto-Filmes-Frontend.git)
    ```
    * Navega até à pasta que acabaste de clonar:
    ```bash
    cd Projeto-Filmes-Frontend
    ```
    * Instala as dependências:
    ```bash
    npm install
    ```
    * "Liga" o servidor do frontend:
    ```bash
    npm run dev
    ```

3.  **Acesso**
    * O teu terminal do frontend vai mostrar um link. Abre-o no teu navegador:
    * **`http://localhost:5173`**

---

## 👨‍💻 Autores (Equipa)

Este projeto foi desenvolvido por:

* Humberto Henrique Medeiros
* josé wanderson
* Gabriel Faheina