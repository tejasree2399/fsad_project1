import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  LabelList,
} from "recharts";

export default function StudentChart({ marks }) {
  const data = Object.entries(marks).map(([subject, score]) => ({
    subject,
    score,
  }));

  const COLORS = [
    "#10b981",
    "#8b5cf6",
    "#3b82f6",
    "#f59e0b",
    "#ec4899",
    "#06b6d4",
  ];

  return (
    <div className="card">
      <h3>Performance Chart</h3>

      <BarChart width={500} height={260} data={data}>
        <XAxis dataKey="subject" stroke="#fff" />
        <YAxis stroke="#fff" />

        <Tooltip
          formatter={(value) => value + "%"}
          contentStyle={{ background: "#020617", border: "none" }}
        />

        <Bar dataKey="score">
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}

          {/* show % on top */}
          <LabelList
            dataKey="score"
            position="top"
            formatter={(v) => v + "%"}
            fill="white"
          />
        </Bar>
      </BarChart>
    </div>
  );
}