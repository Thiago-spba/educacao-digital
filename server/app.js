const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./database');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

app.post('/api/visita', (req, res) => {
    const { pagina, dispositivo } = req.body;
    db.prepare('INSERT INTO visitas (pagina, dispositivo) VALUES (?, ?)').run(pagina, dispositivo);
    res.status(201).json({ message: 'OK' });
});

app.post('/api/quiz', (req, res) => {
    const { pontuacao } = req.body;
    db.prepare('INSERT INTO quiz_resultados (pontuacao) VALUES (?)').run(pontuacao);
    res.status(201).json({ message: 'OK' });
});

// API Avançada para o Painel Admin (Semana 4.4)
app.get('/api/stats', (req, res) => {
    const totalVisitas = db.prepare('SELECT COUNT(*) as count FROM visitas').get().count;
    const totalQuiz = db.prepare('SELECT COUNT(*) as count FROM quiz_resultados').get().count;
    
    // Pega as 50 últimas visitas com data e página (Pág 13 do roteiro)
    const logs = db.prepare('SELECT pagina, dispositivo, data_hora FROM visitas ORDER BY data_hora DESC LIMIT 50').all();
    
    // Conta acessos por página para o gráfico
    const porPagina = db.prepare('SELECT pagina, COUNT(*) as acessos FROM visitas GROUP BY pagina').all();

    res.json({ totalVisitas, totalQuiz, logs, porPagina });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Servidor pronto na porta ${PORT}`));
