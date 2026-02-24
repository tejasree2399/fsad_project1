import { useState } from "react";
import { initialStudents } from "../utils/datastore";
import AddGradeModal from "../components/AddGradeModal";
import Charts from "../components/Charts";
import StudentTable from "../components/StudentTable";
import { useNavigate } from "react-router-dom";

export default function TeacherDashboard(){
  const [students,setStudents]=useState(initialStudents);
  const [show,setShow]=useState(false);
  const navigate=useNavigate();

  const avg=m=>Object.values(m).reduce((a,b)=>a+b)/Object.keys(m).length;

  const topper=students.reduce((a,b)=>avg(a.marks)>avg(b.marks)?a:b);
  const weak=students.reduce((a,b)=>avg(a.marks)<avg(b.marks)?a:b);

  return (
    <div style={{padding:30}}>
      <div className="flex">
        <h2>Teacher Dashboard</h2>
        <button className="logout" onClick={()=>navigate("/")}>Logout</button>
      </div>

      <button onClick={()=>setShow(true)}>+ Add Student</button>

      <div className="flex">
        <div className="card">🏆 Topper: {topper.name}</div>
        <div className="card">⚠ Needs Support: {weak.name}</div>
      </div>

      <Charts students={students}/>
      <StudentTable students={students}/>

      {show && <AddGradeModal addStudent={(s)=>setStudents([...students,s])} close={()=>setShow(false)} />}
    </div>
  );
}