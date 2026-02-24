import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [role,setRole]=useState("teacher");
  const [name,setName]=useState("");
  const navigate=useNavigate();

  const login=()=>{
    if(role==="teacher") navigate("/teacher");
    else navigate("/student",{state:{name}});
  };

  return (
    <div style={{height:"100vh",display:"flex",justifyContent:"center",alignItems:"center"}}>
      <div className="card" style={{width:320}}>
        <h2>Login</h2>

        <select onChange={e=>setRole(e.target.value)}>
          <option value="teacher">Teacher</option>
          <option value="student">Student</option>
        </select>

        {role==="student" && (
          <input placeholder="Enter your name"
                 onChange={e=>setName(e.target.value)} />
        )}

        <button style={{marginTop:15}} onClick={login}>Login</button>
      </div>
    </div>
  );
}