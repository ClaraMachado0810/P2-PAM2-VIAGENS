import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('diarioViagem.db');

export const inicializarBanco = () => {
  try {
    // Adicionamos a coluna 'nome' na tabela
    db.execSync(`
      CREATE TABLE IF NOT EXISTS checkins (
        id INTEGER PRIMARY KEY AUTOINCREMENT, 
        nome TEXT,
        latitude TEXT, 
        longitude TEXT, 
        data TEXT
      );
    `);
    console.log('Banco de dados pronto!');
  } catch (error) {
    console.log('Erro ao inicializar banco: ', error);
  }
};

export const salvarCheckin = (nome, latitude, longitude) => {
  const dataAtual = new Date().toLocaleString('pt-BR');
  try {
    db.runSync(
      'INSERT INTO checkins (nome, latitude, longitude, data) VALUES (?, ?, ?, ?);',
      [nome, latitude.toString(), longitude.toString(), dataAtual]
    );
    console.log('Check-in salvo com sucesso!');
  } catch (error) {
    console.log('Erro ao salvar check-in: ', error);
  }
};

export const buscarCheckins = (callback) => {
  try {
    const dados = db.getAllSync('SELECT * FROM checkins ORDER BY id DESC;');
    callback(dados);
  } catch (error) {
    console.log('Erro ao buscar check-ins: ', error);
    callback([]);
  }
};