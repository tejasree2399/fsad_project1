export default function StudentTable({ students }) {

  const avg = marks =>
    Object.values(marks).reduce((a,b)=>a+b) /
    Object.keys(marks).length;

  return (
    <div className="card">
      <h3>Student Records</h3>

      <table width="100%">
        <thead>
          <tr>
            <th style={{textAlign:"left"}}>Name</th>
            <th style={{textAlign:"right"}}>Average</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s,i)=>{
            const average = avg(s.marks).toFixed(1);
            return (
              <tr key={i}>
                <td>{s.name}</td>
                <td style={{textAlign:"right"}}>{average}%</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}