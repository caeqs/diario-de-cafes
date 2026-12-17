# Diário de Cafés ☕

Projeto da disciplina Programação Web (UNIFEI).

## Sobre o projeto

O Diário de Cafés é um site para quem gosta de café registrar e compartilhar suas opiniões. Depois de criar uma conta e fazer login, a pessoa pode:

- ver e buscar os tipos de café
- abrir um café e ver a descrição e os ingredientes
- avaliar com uma nota e um comentário
- editar e excluir as próprias avaliações
- ver as avaliações de outras pessoas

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
