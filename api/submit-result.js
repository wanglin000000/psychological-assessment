import { neon } from '@neondatabase/serverless';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { userId, score, details, ageGroup } = req.body;
  const databaseUrl = process.env.DATABASE_URL;

  try {
    let result;
    
    if (databaseUrl) {
      const sql = neon(databaseUrl);
      // 创建表（如果不存在）
      await sql`
        CREATE TABLE IF NOT EXISTS assessments (
          id SERIAL PRIMARY KEY,
          user_id VARCHAR(255),
          score INTEGER,
          age_group VARCHAR(50),
          details JSONB,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        );
      `;
      
      // 插入数据
      result = await sql`
        INSERT INTO assessments (user_id, score, age_group, details)
        VALUES (${userId}, ${score}, ${ageGroup}, ${JSON.stringify(details)})
        RETURNING id, created_at;
      `;
    } else {
      // 如果没有配置数据库，返回模拟成功（用于前端 LocalStorage 回退逻辑判断）
      console.log("Database not configured, simulating success for local storage fallback");
      result = [{ id: 'local-' + Date.now(), created_at: new Date() }];
    }

    return res.status(200).json({ 
      success: true, 
      data: result[0] 
    });
  } catch (error) {
    console.error('Database error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Internal server error',
      // 即使出错，也允许前端回退到 LocalStorage
      fallback: true 
    });
  }
}
