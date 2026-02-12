// teste-db.js
const { Client } = require('pg');

const client = new Client({
  host: '127.0.0.1', // Forçando IPv4
  port: 5434,        // Sua porta nova
  user: 'dispia_admin',
  password: 'secret123', // Senha simplificada que definimos
  database: 'dispia_core',
});

console.log('📡 Tentando conectar no banco...');

client.connect()
  .then(() => {
    console.log('✅ SUCESSO! Conexão estabelecida.');
    return client.query('SELECT NOW()');
  })
  .then(res => {
    console.log('⏰ Hora no Banco:', res.rows[0].now);
    console.log('🎉 O banco está perfeito. O problema é na config do NestJS.');
  })
  .catch(err => {
    console.error('❌ ERRO FATAL:', err.message);
    if (err.message.includes('terminated')) {
      console.log('💡 DICA: Isso geralmente é conflito de SSL ou Versão de Senha.');
    }
  })
  .finally(() => client.end());