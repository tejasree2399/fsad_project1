import { useLocation, useNavigate } from "react-router-dom";
import { initialStudents } from "../utils/datastore";
import StudentChart from "../components/StudentChart";

export default function StudentDashboard(){
  const { state } = useLocation();
  const navigate = useNavigate();

  const student = initialStudents.find(
    s => s.name.toLowerCase() === state?.name?.toLowerCase()
  );

  if(!student) return <h2 style={{padding:30}}>Student not found</h2>;

  const avg = Object.values(student.marks)
    .reduce((a,b)=>a+b)/Object.keys(student.marks).length;

  const best = Object.entries(student.marks).sort((a,b)=>b[1]-a[1])[0][0];
  const weak = Object.entries(student.marks).sort((a,b)=>a[1]-b[1])[0][0];

  return (
    <div style={{padding:30}}>
      <div className="flex">
        <h2>{student.name}'s Dashboard</h2>
        <button className="logout" onClick={()=>navigate("/")}>Logout</button>
      </div>

      <div className="card">
        <h3>Average: {avg.toFixed(1)}%</h3>
        <p>⭐ Strength: {best}</p>
        <p>📉 Improve: {weak}</p>
      </div>

      <StudentChart marks={student.marks}/>
    </div>
  );
}