# LUMIÉ - Backend (API)

API em Node.js + Express + Sequelize + MySQL. Cuida de usuários, login (JWT), produtos, estoque,
pedidos, profissionais, agendamentos, avaliações, relatórios e do upload de fotos de produtos.

O site (frontend) fica em **outro projeto** (`front_lumie`) e conversa com esta API.

## Rodar no computador
Pré-requisitos: Node.js 18+ e MySQL ligado.

```
npm install
cp .env.example .env        (ajuste DB_USER e DB_PASS para o SEU MySQL)
```
No MySQL: `CREATE DATABASE db_ecom;`
```
npm run sync                (cria as tabelas - apaga o que já existir)
npm run seed                (dados de teste: categorias, produtos, profissionais, admin)
npm run seed:avaliacoes     (opcional: avaliações de demonstração)
npm start
```
A API fica em **http://localhost:3000** (teste em http://localhost:3000/api).
Login do admin criado pelo seed: `admin@lumie.com` / `admin123`

## Pastas
- `uploads/` fotos de produtos enviadas pelo painel admin (entregues em `/uploads/arquivo.jpg`)
- `rest_client.http` testes de integração (extensão REST Client do VS Code)
- `diagramas_UML/` e `documentacao/` documentação do projeto

## Hospedagem
Não use a Vercel para o backend. Ele precisa de um servidor Node sempre ligado, de um MySQL
acessível pela internet e de disco para as fotos. Use uma hospedagem de Node (Railway, Render...)
com MySQL na nuvem e defina nas variáveis de ambiente: `MYSQL_URL` (endereço único do banco).
Depois rode `npm run sync` e `npm run seed` uma vez. Em hospedagens gratuitas o disco costuma ser
apagado a cada reinício, então fotos enviadas pelo painel podem sumir; fotos por link (URL) não.
Depois de publicado, copie o endereço público do backend para `API_URL_PRODUCAO` no `js/api.js`
do frontend.
