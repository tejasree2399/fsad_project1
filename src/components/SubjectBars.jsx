export default function SubjectBars({ grades }) {
  const subjects = {};

  grades.forEach(g=>{
    subjects[g.subject]=(subjects[g.subject]||[]).concat(Number(g.score));
  });

  const avg = Object.entries(subjects).map(([sub,scores])=>({
    name: sub,
    score: scores.reduce((a,b)=>a+b)/scores.length
  }));

  return (
    <div className="card">
      <h3>Subject Performance</h3>
      <div style={{display:"flex",gap:30,marginTop:20}}>
        {avg.map(s=>(
          <div key={s.name} style={{textAlign:"center"}}>
            <div style={{
              height:s.score*2,
              width:40,
              background:"#10b981",
              borderRadius:8
            }} />
            <p>{s.score.toFixed(0)}%</p>
            <p>{s.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}