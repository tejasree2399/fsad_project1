export default function StatCard({ title, value }) {
  return (
    <div className="card" style={{ minWidth: "180px" }}>
      <h4>{title}</h4>
      <h2>{value}</h2>
    </div>
  );
}