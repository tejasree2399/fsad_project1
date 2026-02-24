import { useState } from "react";
import { subjects } from "../utils/datastore";

export default function AddGradeModal({ addStudent, close }) {
  const [name,setName]=useState("");
  const [marks,setMarks]=useState({});

  const update=(sub,val)=> setMarks({...marks,[sub]:Number(val)});

  const submit=()=>{
    addStudent({name,marks});
    close();
  };

  return (
    <div style={{position:"fixed",top:0,left:0,right:0,bottom:0,
    background:"rgba(0,0,0,0.5)",display:"flex",justifyContent:"center",alignItems:"center"}}>
      <div className="card">
        <h3>Add Student Marks</h3>
        <input placeholder="Student Name" onChange={e=>setName(e.target.value)} />

        {subjects.map(s=>(
          <input key={s} placeholder={s} type="number"
            onChange={e=>update(s,e.target.value)} />
        ))}

        <button onClick={submit}>Add</button>
        <button className="logout" onClick={close}>Cancel</button>
      </div>
    </div>
  );
}