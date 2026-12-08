# Anotacoes pra Samara (oq o front espera do back)

## Back
- porta **3001**
- liberar CORS (`app.use(cors())` ja resolve)

## Token
O front manda o token puro no cabecalho, sem "Bearer":
```
Authorization: TOKEN
```
No back eh so pegar com `req.headers.authorization`

## Rotas das avaliacoes (td c/ token)

| Metodo | Rota | Recebe |
|---|---|---|
| GET | /reviews/cafe/:coffeeId | nd |
| POST | /reviews | { coffeeId, nota, comentario, nomeUsuario } |
| PUT | /reviews/:id | { nota, comentario } |
| DELETE | /reviews/:id | nd |

- o GET tem q devolver uma lista (array)
- POST, PUT e DELETE podem devolver qlqr coisa, tipo `{ mensagem: "ok" }`. O front so olha se deu certo e busca a lista dnv
- se der erro, qlqr status de erro serve (400, 401, 500...)
- no PUT e DELETE, conferir se a avaliacao eh de quem ta logado (1 if so)

## Cada avaliacao do GET tem q ter
```json
{
  "id": 1,
  "nota": 5,
  "comentario": "Muito bom!",
  "coffeeId": 3,
  "nomeUsuario": "ana",
  "userId": 2,
  "createdAt": "2026-12-08T10:00:00.000Z"
}
```
Ideia pro schema.prisma (sem relacao, so colunas):
```prisma
model Review {
  id          Int      @id @default(autoincrement())
  nota        Int
  comentario  String
  coffeeId    Int
  nomeUsuario String
  userId      Int
  createdAt   DateTime @default(now())
}
```
O `userId` vc pega do token no back, nao vem do front.

## No login salvar no localStorage
- `token`
- `usuarioId`
- `nomeUsuario`

## Oq vc mexe no meu codigo
- **App.jsx**: rotas /login e /cadastro + rota privada em volta de / e /cafe/:id
- botao Sair ja ta pronto no **Topo.jsx**, ele apaga os 3 itens do localStorage e vai pra /login
- pode usar minhas classes do css nas suas telas: .card, .form-grupo, .botao, .botao-claro, .mensagem-erro, .mensagem-sucesso
