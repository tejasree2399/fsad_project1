export default function StudentPortal() {
  const grades = [100,95,90];

  const avg = grades.reduce((a,b)=>a+b)/grades.length;

  return (
    <div style={{padding:30}}>
      <h2>Student Dashboard</h2>

      <div className="flex">
        <div className="card">Overall Average: {avg.toFixed(1)}%</div>
        <div className="card">Best Score: {Math.max(...grades)}%</div>
        <div className="card">Assessments: {grades.length}</div>
      </div>

      <div className="card" style={{marginTop:30}}>
        <h3>Recommendation</h3>
        <p>🌟 Excellent performance! Keep pushing forward.</p>
      </div>
    </div>
  );
}