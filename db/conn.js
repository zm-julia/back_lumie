require('dotenv').config() // Carrega as variáveis de ambiente
const { Sequelize } = require('sequelize')

// Local: usa DB_NAME, DB_USER, DB_PASS, DB_HOST e DB_PORT do .env.
// Em hospedagem na nuvem, se existir MYSQL_URL (endereço único do banco), ela tem prioridade.
const db = process.env.MYSQL_URL
    ? new Sequelize(process.env.MYSQL_URL, { dialect: 'mysql' })
    : new Sequelize(
        process.env.DB_NAME,
        process.env.DB_USER,
        process.env.DB_PASS,
        {
            host: process.env.DB_HOST,
            port: process.env.DB_PORT,
            dialect: 'mysql'
        }
    )

db.authenticate()
.then(() => {
    console.log('Conexão realizada com sucesso!')
})
.catch((err) => {
    console.error('Erro ao conectar com banco de dados!', err)
})

module.exports = db
