const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Importa as rotas que foram configuradas na pasta src/routes
const filmeRoutes = require('./src/routes/filmeRoutes');

// Carrega as variáveis de ambiente do arquivo .env
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Configurações básicas
app.use(cors()); // Habilita requisições de outras origens
app.use(express.json()); // Habilita leitura de JSON no corpo das requisições

// -- Rota de Teste (Raiz) --
app.get('/', (req, res) => {
    res.json({
        mensagem: "API Unifecaf Flix rodando com sucesso!",
        documentacao: "Acesse /v1/controle-filmes/filme para listar os filmes."
    });
});

// -- Configuração das Rotas da API --
// Aqui definimos o prefixo "/v1/controle-filmes".
// Como no seu arquivo de rotas (filmeRoutes.js) você definiu "/filme",
// a URL final ficará: http://localhost:3000/v1/controle-filmes/filme
app.use('/v1/controle-filmes', filmeRoutes);

// Inicia o servidor
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
    console.log(`Rota principal: http://localhost:${port}/v1/controle-filmes/filme`);
});