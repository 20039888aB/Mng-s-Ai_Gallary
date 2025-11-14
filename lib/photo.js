import { pool } from './db'

export class Photo {
  // Find photo by ID
  static async findById(id) {
    const client = await pool.connect()
    try {
      const result = await client.query(
        `SELECT p.*, u.username, u.avatar as uploaded_by_username, u.avatar as uploaded_by_avatar
         FROM photos p
         LEFT JOIN users u ON p.uploaded_by = u.id
         WHERE p.id = $1 AND p.status = 'active'`,
        [id]
      )
      return result.rows[0] || null
    } finally {
      client.release()
    }
  }

  // Find all photos with filters
  static async find(query = {}) {
    const client = await pool.connect()
    try {
      const {
        limit = 20,
        skip = 0,
        category,
        search,
        featured,
        status = 'active',
        isPublic = true,
      } = query

      let whereConditions = [`p.status = $1`]
      const params = [status]
      let paramCount = 2

      if (isPublic) {
        whereConditions.push(`p.is_public = $${paramCount}`)
        params.push(true)
        paramCount++
      }

      if (category && category !== 'all') {
        whereConditions.push(`$${paramCount} = ANY(p.tags)`)
        params.push(category.toLowerCase())
        paramCount++
      }

      if (featured === 'true') {
        whereConditions.push(`p.is_featured = $${paramCount}`)
        params.push(true)
        paramCount++
      }

      if (search) {
        whereConditions.push(
          `(p.title ILIKE $${paramCount} OR p.description ILIKE $${paramCount} OR $${paramCount} = ANY(p.tags) OR p.location ILIKE $${paramCount})`
        )
        params.push(`%${search}%`)
        paramCount++
      }

      const whereClause = whereConditions.join(' AND ')

      const result = await client.query(
        `SELECT p.*, u.username as uploaded_by_username, u.avatar as uploaded_by_avatar
         FROM photos p
         LEFT JOIN users u ON p.uploaded_by = u.id
         WHERE ${whereClause}
         ORDER BY p.date_uploaded DESC
         LIMIT $${paramCount} OFFSET $${paramCount + 1}`,
        [...params, limit, skip]
      )

      // Get total count
      const countResult = await client.query(
        `SELECT COUNT(*) FROM photos p WHERE ${whereClause}`,
        params
      )

      return {
        photos: result.rows,
        total: parseInt(countResult.rows[0].count),
        limit,
        skip,
        hasMore: skip + limit < parseInt(countResult.rows[0].count),
      }
    } finally {
      client.release()
    }
  }

  // Create new photo
  static async create(photoData) {
    const client = await pool.connect()
    try {
      const {
        title,
        description,
        imageUrl,
        publicId,
        thumbnailUrl,
        tags = [],
        location,
        camera = {},
        dimensions = {},
        fileSize,
        format,
        uploadedBy,
        dateOriginal,
      } = photoData

      const result = await client.query(
        `INSERT INTO photos (
          title, description, image_url, public_id, thumbnail_url, tags, location,
          camera_make, camera_model, camera_lens, camera_aperture, camera_shutter, camera_iso, camera_focal_length,
          dimensions_width, dimensions_height, file_size, format,
          uploaded_by, date_original, date_uploaded, last_modified, status, is_public
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 'active', true
        )
        RETURNING *`,
        [
          title.trim(),
          description?.trim() || null,
          imageUrl,
          publicId,
          thumbnailUrl || imageUrl,
          tags,
          location?.trim() || null,
          camera.make || null,
          camera.model || null,
          camera.lens || null,
          camera.settings?.aperture || null,
          camera.settings?.shutter || null,
          camera.settings?.iso || null,
          camera.settings?.focalLength || null,
          dimensions.width || null,
          dimensions.height || null,
          fileSize || 0,
          format || null,
          uploadedBy,
          dateOriginal ? new Date(dateOriginal) : null,
        ]
      )

      // Get with user info
      const photoWithUser = await this.findById(result.rows[0].id)
      return photoWithUser
    } finally {
      client.release()
    }
  }

  // Update photo
  static async update(id, updates) {
    const client = await pool.connect()
    try {
      const fields = []
      const values = []
      let paramCount = 1

      // Map camelCase to snake_case
      const fieldMap = {
        title: 'title',
        description: 'description',
        imageUrl: 'image_url',
        publicId: 'public_id',
        thumbnailUrl: 'thumbnail_url',
        tags: 'tags',
        location: 'location',
        isPublic: 'is_public',
        isFeatured: 'is_featured',
        status: 'status',
      }

      for (const [key, value] of Object.entries(updates)) {
        if (value !== undefined && fieldMap[key]) {
          fields.push(`${fieldMap[key]} = $${paramCount}`)
          values.push(value)
          paramCount++
        }
      }

      if (fields.length === 0) return null

      fields.push(`last_modified = CURRENT_TIMESTAMP`)
      values.push(id)

      const result = await client.query(
        `UPDATE photos SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`,
        values
      )

      return result.rows[0] || null
    } finally {
      client.release()
    }
  }

  // Delete photo (soft delete)
  static async delete(id) {
    return await this.update(id, { status: 'deleted' })
  }

  // Increment views
  static async incrementViews(id) {
    const client = await pool.connect()
    try {
      await client.query(
        `UPDATE photos SET views = views + 1 WHERE id = $1`,
        [id]
      )
    } finally {
      client.release()
    }
  }

  // Get featured photos
  static async getFeatured(limit = 10) {
    return await this.find({ featured: 'true', limit, status: 'active' })
  }

  // Get recent photos
  static async getRecent(limit = 20) {
    return await this.find({ limit, status: 'active', isPublic: true })
  }
}

export default Photo

