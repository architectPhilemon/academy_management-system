const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.POSTGRES_URI,
});

const connectPostgres = async () => {
  try {
    await pool.connect();
    console.log('Postgres connected');
  } catch (err) {
    console.error('Postgres connection error', err);
    process.exit(1);
  }
};

module.exports = { connectPostgres, pool };