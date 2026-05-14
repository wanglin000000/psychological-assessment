import { neon } from '@neondatabase/serverless';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { userId } = req.query;
  const databaseUrl = process.env.DATABASE_URL;

  try {
    let history = [];

    if (databaseUrl && userId) {
      const sql = neon(databaseUrl);
      history = await sql`
        SELECT id, score, age_group, created_at 
        FROM assessments 
        WHERE user_id = ${userId} 
        ORDER BY created_at DESC 
        LIMIT 20;
      `;
    }

    return res.status(200).json({ success: true, data: history });
  } catch (error) {
    console.error('Database error:', error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
}
