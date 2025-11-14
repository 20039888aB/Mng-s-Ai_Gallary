import { pool } from './db'
import bcryptjs from 'bcryptjs'
import crypto from 'crypto'

export class User {
  // Find user by username or email
  static async findByUsernameOrEmail(identifier) {
    const client = await pool.connect()
    try {
      const result = await client.query(
        `SELECT * FROM users WHERE username = $1 OR email = $1 LIMIT 1`,
        [identifier]
      )
      return result.rows[0] || null
    } finally {
      client.release()
    }
  }

  // Find user by ID
  static async findById(id) {
    const client = await pool.connect()
    try {
      const result = await client.query(
        `SELECT id, username, email, role, avatar, nickname, bio, description, is_active, created_at, last_login FROM users WHERE id = $1 LIMIT 1`,
        [id]
      )
      return result.rows[0] || null
    } finally {
      client.release()
    }
  }

  // Find user by email
  static async findByEmail(email) {
    const client = await pool.connect()
    try {
      const result = await client.query(
        `SELECT * FROM users WHERE email = $1 LIMIT 1`,
        [email.toLowerCase()]
      )
      return result.rows[0] || null
    } finally {
      client.release()
    }
  }

  // Find user by reset token
  static async findByResetToken(token) {
    const client = await pool.connect()
    try {
      const hashedToken = crypto.createHash('sha256').update(token).digest('hex')
      const result = await client.query(
        `SELECT * FROM users WHERE reset_password_token = $1 AND reset_password_expire > NOW() LIMIT 1`,
        [hashedToken]
      )
      return result.rows[0] || null
    } finally {
      client.release()
    }
  }

  // Create new user
  static async create(userData) {
    const client = await pool.connect()
    try {
      const { username, email, password, role = 'user' } = userData
      
      // Hash password
      const salt = await bcryptjs.genSalt(12)
      const hashedPassword = await bcryptjs.hash(password, salt)

      const result = await client.query(
        `INSERT INTO users (username, email, password, role, is_active, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
         RETURNING id, username, email, role, avatar, is_active, created_at`,
        [username.trim(), email.toLowerCase().trim(), hashedPassword, role, true]
      )

      return result.rows[0]
    } finally {
      client.release()
    }
  }

  // Update user
  static async update(id, updates) {
    const client = await pool.connect()
    try {
      const fields = []
      const values = []
      let paramCount = 1

      if (updates.password) {
        const salt = await bcryptjs.genSalt(12)
        updates.password = await bcryptjs.hash(updates.password, salt)
      }

      for (const [key, value] of Object.entries(updates)) {
        if (value !== undefined) {
          const dbKey = key.replace(/([A-Z])/g, '_$1').toLowerCase()
          fields.push(`${dbKey} = $${paramCount}`)
          values.push(value)
          paramCount++
        }
      }

      if (fields.length === 0) return null

      fields.push(`updated_at = CURRENT_TIMESTAMP`)
      values.push(id)

      const result = await client.query(
        `UPDATE users SET ${fields.join(', ')} WHERE id = $${paramCount}
         RETURNING id, username, email, role, avatar, is_active, created_at, updated_at`,
        values
      )

      return result.rows[0] || null
    } finally {
      client.release()
    }
  }

  // Compare password
  static async comparePassword(plainPassword, hashedPassword) {
    return await bcryptjs.compare(plainPassword, hashedPassword)
  }

  // Generate password reset token
  static generateResetToken() {
    return crypto.randomBytes(32).toString('hex')
  }

  // Update last login
  static async updateLastLogin(id) {
    const client = await pool.connect()
    try {
      await client.query(
        `UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = $1`,
        [id]
      )
    } finally {
      client.release()
    }
  }

  // Update avatar
  static async updateAvatar(id, avatarUrl) {
    const client = await pool.connect()
    try {
      const result = await client.query(
        `UPDATE users SET avatar = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2
         RETURNING id, username, email, role, avatar, nickname, bio, description, is_active, created_at, updated_at`,
        [avatarUrl, id]
      )
      return result.rows[0] || null
    } finally {
      client.release()
    }
  }

  // Update profile
  static async updateProfile(id, profileData) {
    const client = await pool.connect()
    try {
      const { nickname, bio, description, avatar } = profileData
      const fields = []
      const values = []
      let paramCount = 1

      if (nickname !== undefined) {
        fields.push(`nickname = $${paramCount}`)
        values.push(nickname?.trim() || null)
        paramCount++
      }
      if (bio !== undefined) {
        fields.push(`bio = $${paramCount}`)
        values.push(bio?.trim() || null)
        paramCount++
      }
      if (description !== undefined) {
        fields.push(`description = $${paramCount}`)
        values.push(description?.trim() || null)
        paramCount++
      }
      if (avatar !== undefined) {
        fields.push(`avatar = $${paramCount}`)
        values.push(avatar || null)
        paramCount++
      }

      if (fields.length === 0) return null

      fields.push(`updated_at = CURRENT_TIMESTAMP`)
      values.push(id)

      const result = await client.query(
        `UPDATE users SET ${fields.join(', ')} WHERE id = $${paramCount}
         RETURNING id, username, email, role, avatar, nickname, bio, description, is_active, created_at, updated_at`,
        values
      )
      return result.rows[0] || null
    } finally {
      client.release()
    }
  }
}

export default User

