import LogoutButton from "./LogoutButton";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#000",
        color: "#fff",
      }}
    >
      <header
        style={{
          backgroundColor: "#111",
          padding: "20px",
          borderBottom: "1px solid #333",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>Painel Administrativo</h1>

        <LogoutButton />
      </header>

      <main
        style={{
          padding: "20px",
        }}
      >
        {children}
      </main>
    </div>
  );
}