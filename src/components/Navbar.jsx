function Navbar() {
  return (
    <nav
      style={{
        padding: "16px 24px",
        borderBottom: "1px solid #e5e5e5",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div>
        <h1 style={{ margin: 0, fontSize: "24px" }}>VibeMap</h1>
        <span style={{ fontSize: "13px", color: "#666" }}>
          Discover places by mood
        </span>
      </div>

      <div style={{ fontSize: "14px", color: "#444" }}>
        Smart Local Discovery
      </div>
    </nav>
  );
}

export default Navbar;

