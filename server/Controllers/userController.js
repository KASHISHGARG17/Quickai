import pool from '../config/db.js'

export const syncUser = async (req, res) => {
  try {
    const { id, email, name, image } = req.body

    if (!id || !email) {
      return res.status(400).json({ error: 'User ID and email are required' })
    }

    // Upsert the user using ON CONFLICT on ID
    await pool.query(
      `INSERT INTO users (id, email, name, image)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (id)
       DO UPDATE SET
         email = EXCLUDED.email,
         name = EXCLUDED.name,
         image = EXCLUDED.image`,
      [id, email, name, image]
    )

    res.json({ success: true, message: 'User synced successfully' })
  } catch (error) {
    console.error('Error syncing user:', error.message)
    res.status(500).json({ error: 'Failed to sync user' })
  }
}
