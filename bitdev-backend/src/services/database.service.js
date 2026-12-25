const pool = require("../database");

class DatabaseService {
  // ===== UTILISATEURS =====

  async createUser(lnbitsUserId, username, email) {
    const query = `
      INSERT INTO users (lnbits_user_id, username, email, bonus_claimed)
      VALUES ($1, $2, $3, false)
      ON CONFLICT (lnbits_user_id) DO UPDATE SET username = $2, email = $3
      RETURNING *
    `;
    const result = await pool.query(query, [lnbitsUserId, username, email]);
    return result.rows[0];
  }

  async getUserByLnbitsId(lnbitsUserId) {
    const query = "SELECT * FROM users WHERE lnbits_user_id = $1";
    const result = await pool.query(query, [lnbitsUserId]);
    return result.rows[0];
  }

  async markBonusClaimed(userId) {
    const query = `
      UPDATE users
      SET bonus_claimed = true
      WHERE id = $1
      RETURNING *
    `;
    const result = await pool.query(query, [userId]);
    return result.rows[0];
  }
}

module.exports = new DatabaseService();
