const { Pool } = require('../config/dbPostgres');
const pool = require('../config/dbPostgres').pool;
const bcrypt = require('bcryptjs');

class User {
  static async create({ name, email, password, role }) {
    const hashed = await bcrypt.hash(password, 10);
    const query = `INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *`;
    const values = [name, email, hashed, role];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async findByEmail(email) {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0];
  }
}

module.exports = User;