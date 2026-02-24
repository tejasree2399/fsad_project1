import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LabelList,
} from "recharts";
import { subjects } from "../utils/datastore";

export default function Charts({ students }) {
  // calculate subject averages
  const subjectAvg = subjects.map((sub) => {
    const total = students.reduce((sum, s) => sum + s.marks[sub], 0);
    return { subject: sub, avg: total / students.length };
  });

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
      <h3>Class Performance</h3>

      <div
        style={{
          display: "flex",
          gap: "40px",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        {/* BAR CHART */}
        <BarChart width={420} height={260} data={subjectAvg}>
          <XAxis dataKey="subject" stroke="#fff" />
          <YAxis stroke="#fff" />

          <Tooltip
            formatter={(value) => value.toFixed(1) + "%"}
            contentStyle={{ background: "#020617", border: "none" }}
          />

          <Bar dataKey="avg">
            {subjectAvg.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}

            {/* show % on bars */}
            <LabelList
              dataKey="avg"
              position="top"
              formatter={(v) => v.toFixed(1) + "%"}
              fill="white"
            />
          </Bar>
        </BarChart>

        {/* PIE CHART */}
        <PieChart width={320} height={260}>
          <Pie
            data={subjectAvg}
            dataKey="avg"
            nameKey="subject"
            outerRadius={90}
            label={({ subject, avg }) =>
              `${subject}: ${avg.toFixed(1)}%`
            }
          >
            {subjectAvg.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </div>
    </div>
  );
}