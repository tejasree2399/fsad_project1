export default function RecentGrades({ data }) {
  return (
    <div className="card" style={{marginTop:30}}>
      <h3>Recent Grades</h3>
      <table width="100%">
        <thead>
          <tr>
            <th>Student</th>
            <th>Subject</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>
          {data.map((s,i)=>(
            <tr key={i}>
              <td>{s.name}</td>
              <td>{s.subject}</td>
              <td>{s.score}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}