// POST /api/review — 판정을 mab_review_results에 저장(같은 리뷰어·샘플이면 UPDATE)
import mysql from 'mysql2/promise';
function cfg(){
  return { host:process.env.DB_HOST, port:Number(process.env.DB_PORT||3306),
    user:process.env.DB_USER, password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME, charset:'utf8mb4' };
}
export default async function handler(req, res){
  if(req.method!=='POST') return res.status(405).json({error:'POST only'});
  if(!process.env.DB_HOST) return res.status(500).json({error:'DB 환경변수 미설정'});
  const b = req.body||{};
  if(!b.reviewer || !b.verdict || b.sample_id==null) return res.status(400).json({error:'sample_id, reviewer, verdict 필수'});
  let conn;
  try{
    conn = await mysql.createConnection(cfg());
    const [ex] = await conn.execute(
      'SELECT review_id FROM mab_review_results WHERE sample_id=? AND reviewer=?',
      [b.sample_id, String(b.reviewer)]);
    if(ex.length){
      await conn.execute(
        'UPDATE mab_review_results SET verdict=?, feedback=?, reviewed_at=NOW() WHERE review_id=?',
        [String(b.verdict), String(b.feedback||''), ex[0].review_id]);
    } else {
      await conn.execute(
        'INSERT INTO mab_review_results (sample_id, reviewer, verdict, feedback) VALUES (?,?,?,?)',
        [b.sample_id, String(b.reviewer), String(b.verdict), String(b.feedback||'')]);
    }
    return res.status(200).json({ ok:true, updated: ex.length>0 });
  }catch(e){ return res.status(500).json({error:String(e&&e.message||e)}); }
  finally{ if(conn) await conn.end(); }
}
