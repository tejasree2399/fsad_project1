import { useNavigate } from "react-router-dom";
import { BarChart3 } from "lucide-react";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{height:"100vh",display:"flex",justifyContent:"center",alignItems:"center",textAlign:"center"}}>
      <div>
        <BarChart3 size={60} color="#34d399"/>
        <h1>Student Performance Analytics</h1>
        <p>Track progress • Analyze performance • Improve results</p>
        <button onClick={()=>navigate("/login")}>Get Started</button>
      </div>
    </div>
  );
}