
# Solução Web — Parceiros iFood

Aplicação web voltada para **gestão financeira e administrativa** de parceiros iFood.

## 🚀 Stack
- **HTML5, CSS3, JavaScript**
- **Mock API (json-server)** para persistência local
- **Oracle SQL** (schema incluso)

## ▶️ Como rodar a API (mock)
```bash
npm install
npm run dev:api
```
- Endpoints: `http://localhost:3000/api/partners` etc.

## ▶️ Front-end
Abra `index.html` com Live Server. A página `parceiros.html` consome a API mock.

## 🔌 Endpoints
- `GET/POST/PATCH/DELETE /api/partners`
- `GET/POST/PATCH/DELETE /api/expenses`
- `GET/POST/PATCH/DELETE /api/revenues`
- `GET/POST/PATCH/DELETE /api/transactions`

## 🗄 Banco (Oracle)
DDL em `database/schema.sql` (tabelas partners/revenues/expenses + view de resumo).

## ✅ Roadmap
- [x] Layout responsivo
- [x] CRUD de parceiros (mock)
- [x] Integração com API (mock)
- [ ] Backend real (Oracle) + autenticação
