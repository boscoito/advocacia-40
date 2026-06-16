type Props = {
  totalLeads: number;
  novos: number;
  clientes: number;
  retornosVencidos: number;
};

export default function Dashboard({
  totalLeads,
  novos,
  clientes,
  retornosVencidos,
}: Props) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "16px",
        marginBottom: "24px",
      }}
    >
      <div style={{ background: "#2563eb", padding: "20px", borderRadius: "8px" }}>
        <h3>Total Leads</h3>
        <h2>{totalLeads}</h2>
      </div>

      <div style={{ background: "#ca8a04", padding: "20px", borderRadius: "8px" }}>
        <h3>Novos</h3>
        <h2>{novos}</h2>
      </div>

      <div style={{ background: "#16a34a", padding: "20px", borderRadius: "8px" }}>
        <h3>Clientes</h3>
        <h2>{clientes}</h2>
      </div>

      <div style={{ background: "#dc2626", padding: "20px", borderRadius: "8px" }}>
        <h3>Retornos Vencidos</h3>
        <h2>{retornosVencidos}</h2>
      </div>
    </div>
  );
}