require('dotenv').config()
const express = require('express')
const cors = require('cors')
const path = require('path')
const fs = require('fs')

const db = require('./db/conn')
require('./models/rel') // garante que os relacionamentos sejam carregados

const app = express()

// CORS liberado: o frontend pode estar em outro endereço (Live Server, Vercel...) e chamar esta API
app.use(cors())
app.use(express.json())

// Rotas da API
app.use(require('./routes/usuarioRoutes'))
app.use(require('./routes/categoriaRoutes'))
app.use(require('./routes/produtoRoutes'))
app.use(require('./routes/estoqueRoutes'))
app.use(require('./routes/pedidoRoutes'))
app.use(require('./routes/relatorioRoutes'))
app.use(require('./routes/cepRoutes'))
app.use(require('./routes/profissionalRoutes'))
app.use(require('./routes/servicoRoutes'))
app.use(require('./routes/agendamentoRoutes'))
app.use(require('./routes/avaliacaoRoutes'))

// Rota de teste rápido da API
app.get('/api', (req, res) => {
    res.json({ mensagem: 'API LUMIÉ Beauty & Professionals no ar!' })
})

// Imagens enviadas pelo painel admin ficam em backend/uploads e são acessadas em /uploads/arquivo.jpg
const pastaUploads = path.join(__dirname, 'uploads')
try { fs.mkdirSync(pastaUploads, { recursive: true }) } catch (err) { /* hospedagem somente leitura: segue sem criar */ }
app.use('/uploads', express.static(pastaUploads))

// Compatibilidade: imagens enviadas antes da separação ficavam em frontend/uploads
const pastaUploadsAntiga = path.join(__dirname, '..', 'frontend', 'uploads')
if (fs.existsSync(pastaUploadsAntiga)) app.use('/uploads', express.static(pastaUploadsAntiga))

// Só para uso local: se existir a pasta ../frontend, o backend também mostra o site em http://localhost:3000.
// Numa hospedagem só do backend, coloque SERVIR_FRONTEND=false no .env (ou simplesmente não envie a pasta frontend).
const pastaFrontend = path.join(__dirname, '..', 'frontend')
if (process.env.SERVIR_FRONTEND !== 'false' && fs.existsSync(pastaFrontend)) {
    app.use(express.static(pastaFrontend))
}

const PORT = process.env.PORT || 3000

db.authenticate()
    .then(() => {
        app.listen(PORT, () => {
            console.log('--------------------------------------------------')
            console.log(`Servidor rodando em http://localhost:${PORT}`)
            console.log('--------------------------------------------------')
        })
    })
    .catch((err) => {
        console.error('Não foi possível iniciar o servidor: erro de conexão com o banco.', err)
    })
