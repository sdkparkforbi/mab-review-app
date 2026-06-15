// GET /api/samples — mab_review_samples(300) 조회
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
      `SELECT sample_id, target_node, target_subcat, record_json, gpt_interpretation
       FROM mab_review_samples
       WHERE gpt_interpretation IS NOT NULL AND gpt_interpretation <> ''
       ORDER BY sample_id`);
    res.setHeader('Cache-Control','no-store');
    return res.status(200).json({ rows });
  }catch(e){ return res.status(500).json({error:String(e&&e.message||e), rows:[]}); }
  finally{ if(conn) await conn.end(); }
}
