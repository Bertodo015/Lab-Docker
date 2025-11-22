const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Habilita chamadas de outras origens (nosso frontend)
app.use(cors());

app.get('/produtos', (req, res) => {
    console.log(`[${new Date().toISOString()}] Recebi uma requisição!`);
    res.json([
        { id: 1, nome: "Notebook Gamer", preco: 4500.00 },
        { id: 2, nome: "Mouse Sem Fio", preco: 120.00 },
        { id: 3, nome: "Teclado Mecânico", preco: 350.00 }
    ]);
});

app.listen(PORT, () => {
    console.log(`🚀 Backend rodando na porta ${PORT}`);
});