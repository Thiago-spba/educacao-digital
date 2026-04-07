const Database = require('better-sqlite3');
const db = new Database('database.db');

// Criar tabelas conforme o roteiro de extensão (Pág 12)
db.exec(`
  CREATE TABLE IF NOT EXISTS visitas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    pagina TEXT,
    dispositivo TEXT,
    data_hora DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS quiz_resultados (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    pontuacao INTEGER,
    data_hora DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

console.log('✅ Banco de Dados SQLite pronto.');
module.exports = db;
