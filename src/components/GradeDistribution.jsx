export default function GradeDistribution() {
  const grades = [
    { grade: "A", count: 5 },
    { grade: "B", count: 0 },
    { grade: "C", count: 0 },
    { grade: "D", count: 0 },
    { grade: "F", count: 0 },
  ];

  return (
    <div className="card">
      <h3>Grade Distribution</h3>
      {grades.map(g => (
        <p key={g.grade}>{g.grade} — {g.count}</p>
      ))}
    </div>
  );
}