# Diário de Cafés ☕

Projeto da disciplina Programação Web (UNIFEI).

## Sobre o projeto

O Diário de Cafés é um site para quem gosta de café registrar e compartilhar suas opiniões. Depois de criar uma conta e fazer login, a pessoa pode:

- ver e buscar os tipos de café
- abrir um café e ver a descrição e os ingredientes
- avaliar com uma nota e um comentário
- editar e excluir as próprias avaliações
- ver as avaliações de outras pessoas

## Telas
<img width="1440" height="900" alt="Captura de Tela 2026-12-17 às 14 49 40" src="https://github.com/user-attachments/assets/d711a397-b0e7-45d1-bf62-e0ab172c2e6f" />
<img width="1440" height="900" alt="Captura de Tela 2026-12-17 às 14 49 53" src="https://github.com/user-attachments/assets/fd227e75-82fc-4b9a-942a-68a2f9a907a3" />
<img width="1440" height="900" alt="Captura de Tela 2026-12-17 às 14 50 01" src="https://github.com/user-attachments/assets/55d2b7f7-8df8-40a7-9800-e80730064436" />
<img width="1440" height="900" alt="Captura de Tela 2026-12-17 às 14 50 16" src="https://github.com/user-attachments/assets/21807231-13a9-4701-8091-0d96b8c98500" />
<img width="1440" height="900" alt="Captura de Tela 2026-12-17 às 14 50 23" src="https://github.com/user-attachments/assets/3c718c86-1e19-487d-9961-1b85243563c2" />
<img width="1440" height="900" alt="Captura de Tela 2026-12-17 às 14 50 30" src="https://github.com/user-attachments/assets/b4e38eb7-3e11-4f2e-bf3e-15001671b9fd" />
<img width="1440" height="900" alt="Captura de Tela 2026-12-17 às 14 50 40" src="https://github.com/user-attachments/assets/46155d8c-41e2-4a15-905f-72783aed4da5" />

## Tecnologias

- **Frontend:** React, Vite, React Router, Zod e CSS
- **Backend:** Node.js, Express, JWT e bcrypt
- **Banco de dados:** SQLite com Prisma
- **API externa:** [Sample APIs](https://api.sampleapis.com/coffee/hot)

## Como rodar

### Backend

Crie o arquivo `backend/.env`:

```
DATABASE_URL="file:./dev.db"
JWT_SECRET="coloque_uma_chave_aqui"
```

Para gerar a chave:

```bash
node -p "require('crypto').randomBytes(64).toString('hex')"
```

Depois rode:

```bash
cd backend
npm install
npx prisma db push
npx prisma generate
npm run dev
```

### Frontend

Crie o arquivo `frontend/.env`:

```
VITE_API_URL=http://localhost:3001
```

Em outro terminal, rode:

```bash
cd frontend
npm install
npm run dev
```

Abra http://localhost:5173

## Integrantes

- Ana Clara Caetano: [caeqs](https://github.com/caeqs)
- Samara Feitosa: [SamaraFeitosa](https://github.com/SamaraFeitosa)

## Divisão do trabalho

- **Ana Clara:** telas de cafés e avaliações, CSS
- **Samara:** backend, banco de dados, login
