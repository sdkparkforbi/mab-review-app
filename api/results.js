// GET /api/results — mab_review_results 조회(대시보드용)
import mysql from 'mysql2/promise';
function cfg(){
  return { host:process.env.DB_HOST, port:Number(process.env.DB_PORT||3306),
    user:process.env.DB_USER, password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME, charset:'utf8mb4' };
}
export default async function handler(req, res){
  if(!process.env.DB_HOST) return res.status(500).json({error:'DB 환경변수 미설정', rows:[]});
  let conn;
  try{
    conn = await mysql.createConnection(cfg());
    const [rows] = await conn.query(
      `SELECT r.review_id, r.sample_id, r.reviewer, r.verdict, r.feedback, r.reviewed_at,
              s.target_node, s.target_subcat
       FROM mab_review_results r
       LEFT JOIN mab_review_samples s ON s.sample_id = r.sample_id
       ORDER BY r.reviewed_at DESC LIMIT 2000`);
    res.setHeader('Cache-Control','no-store');
    return res.status(200).json({ rows });
  }catch(e){ return res.status(500).json({error:String(e&&e.message||e), rows:[]}); }
  finally{ if(conn) await conn.end(); }
}
