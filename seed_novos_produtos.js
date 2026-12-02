
const conn = require('./db/conn')
const { Categoria, Produto, Estoque } = require('./models/rel')

async function seedNovosProdutos() {
    try {
        const categorias = {
            maquiagem: await Categoria.findOne({ where: { nome: 'Maquiagem' } }),
            skincare: await Categoria.findOne({ where: { nome: 'Skincare' } }),
            cabelos: await Categoria.findOne({ where: { nome: 'Cabelos' } })
        }

        const produtos = [
            ['maquiagem', 'Batom Velvet Rosé LUMIÉ', 'Batom cremoso em tom rosé, com acabamento aveludado e confortável para o dia a dia.', 39.90, 28, '01'],
            ['maquiagem', 'Base Skin Veil LUMIÉ', 'Base líquida de cobertura uniforme e acabamento natural para uma pele com aparência suave.', 69.90, 24, '02'],
            ['maquiagem', 'Blush Petal LUMIÉ', 'Blush compacto em tom rosado, com textura macia e acabamento delicadamente iluminado.', 44.90, 22, '03'],
            ['maquiagem', 'Gloss Brilho Natural LUMIÉ', 'Gloss labial com brilho delicado e textura confortável para realçar os lábios.', 34.90, 30, '04'],
            ['maquiagem', 'Máscara de Cílios Intense LUMIÉ', 'Máscara para cílios que ajuda a destacar e definir o olhar, ideal para maquiagem do dia a dia.', 49.90, 26, '05'],
            ['maquiagem', 'Paleta Rosé Essentials LUMIÉ', 'Paleta de sombras com tons rosados e neutros para criar maquiagens naturais ou marcantes.', 79.90, 16, '06'],
            ['maquiagem', 'Corretivo Soft Cover LUMIÉ', 'Corretivo líquido de cobertura construível para uniformizar a aparência da pele.', 42.90, 20, '07'],
            ['maquiagem', 'Pó Solto Air Finish LUMIÉ', 'Pó facial solto de textura fina para ajudar a finalizar e manter a maquiagem com aparência uniforme.', 54.90, 18, '08'],
            ['skincare', 'Sérum Glow Drops LUMIÉ', 'Sérum facial de textura leve para complementar a rotina de hidratação e cuidado da pele.', 89.90, 21, '09'],
            ['skincare', 'Gel de Limpeza Pure LUMIÉ', 'Gel de limpeza facial para a rotina diária, com sensação refrescante e limpeza suave.', 46.90, 25, '10'],
            ['skincare', 'Creme Facial Calm LUMIÉ', 'Hidratante facial de textura cremosa para ajudar a manter a pele macia e hidratada.', 64.90, 19, '11'],
            ['skincare', 'Máscara Facial Cloud LUMIÉ', 'Máscara facial cremosa para um momento de cuidado e hidratação na rotina de skincare.', 39.90, 17, '12'],
            ['cabelos', 'Shampoo Silk Touch LUMIÉ', 'Shampoo de limpeza suave para a rotina capilar, deixando os fios com sensação de leveza.', 42.90, 23, '13'],
            ['cabelos', 'Condicionador Silk Touch LUMIÉ', 'Condicionador para desembaraçar e deixar os cabelos macios e fáceis de pentear.', 44.90, 23, '14'],
            ['cabelos', 'Máscara Capilar Repair LUMIÉ', 'Máscara de tratamento para nutrir e cuidar dos fios, complementando a rotina capilar.', 69.90, 15, '15'],
            ['cabelos', 'Óleo Capilar Shine LUMIÉ', 'Óleo finalizador para dar brilho e maciez aos fios, com aplicação prática no comprimento e pontas.', 59.90, 20, '16']
        ]

        let cadastrados = 0
        let ignorados = 0

        for (const [cat, nome, descricao, preco, estoque, numero] of produtos) {
            const categoria = categorias[cat]
            if (!categoria) throw new Error(`Categoria não encontrada: ${cat}`)

            const existente = await Produto.findOne({ where: { nome } })
            if (existente) {
                ignorados++
                continue
            }

            const criado = await Produto.create({
                idCategoria: categoria.codCategoria,
                nome,
                descricao,
                preco,
                imagem_url: `/img/produtos/lumie-produto-${numero}.webp`
            })

            await Estoque.create({
                idProduto: criado.codProduto,
                quantidade_atual: estoque,
                quantidade_minima: 5
            })

            cadastrados++
        }

        console.log('Produtos LUMIÉ cadastrados:', cadastrados)
        console.log('Produtos existentes ignorados:', ignorados)
        console.log('Cadastro finalizado!')
    } catch (err) {
        console.error('Erro:', err)
        process.exitCode = 1
    } finally {
        await conn.close()
    }
}

seedNovosProdutos()
