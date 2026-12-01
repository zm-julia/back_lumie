-- Atualiza os locais de atendimento das profissionais para Santa Catarina
-- SEM apagar o banco. Rode no MySQL (Workbench, terminal, etc.) no banco do projeto.
-- Exemplo: USE db_ecom;

UPDATE localizacoes l
JOIN profissionais p ON p.codProfissional = l.idProfissional
SET l.cep = '88010-001', l.logradouro = 'Rua Felipe Schmidt', l.bairro = 'Centro',
    l.localidade = 'Florianópolis', l.uf = 'SC', l.numero = '600',
    l.latitude = -27.5956, l.longitude = -48.5485
WHERE p.nome = 'Camila Rocha';

UPDATE localizacoes l
JOIN profissionais p ON p.codProfissional = l.idProfissional
SET l.cep = '88330-104', l.logradouro = 'Quarta Avenida', l.bairro = 'Centro',
    l.localidade = 'Balneário Camboriú', l.uf = 'SC', l.numero = '500',
    l.latitude = -26.9925, l.longitude = -48.6350
WHERE p.nome = 'Bianca Lima';

UPDATE localizacoes l
JOIN profissionais p ON p.codProfissional = l.idProfissional
SET l.cep = '88350-380', l.logradouro = 'Rua do Convento', l.bairro = 'Centro',
    l.localidade = 'Brusque', l.uf = 'SC', l.numero = '120',
    l.latitude = -27.0983, l.longitude = -48.9172
WHERE p.nome = 'Juliana Mendes';

UPDATE localizacoes l
JOIN profissionais p ON p.codProfissional = l.idProfissional
SET l.cep = '88802-330', l.logradouro = 'Rua General Lauro Sodré', l.bairro = 'Comerciário',
    l.localidade = 'Criciúma', l.uf = 'SC', l.numero = '300',
    l.latitude = -28.6745, l.longitude = -49.3660
WHERE p.nome = 'Lívia Castro';

-- Endereço do usuário administrador
UPDATE usuarios
SET cep = '88010-001', logradouro = 'Rua Felipe Schmidt', bairro = 'Centro',
    localidade = 'Florianópolis', uf = 'SC', numero = '1000'
WHERE email = 'admin@lumie.com';

-- Conferir o resultado:
SELECT p.nome, l.logradouro, l.numero, l.bairro, l.localidade, l.uf, l.latitude, l.longitude
FROM localizacoes l JOIN profissionais p ON p.codProfissional = l.idProfissional;
