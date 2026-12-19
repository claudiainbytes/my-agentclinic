const navItems = ["Agents", "Ailments", "Therapies", "Appointments"];

export default function Home() {
  return (
    <>
      <header className="header">
        <h1>AgentClinic</h1>
        <nav aria-label="Main">
          <ul className="nav">
            {navItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </nav>
        {/* Backend status indicator goes here (roadmap 0.3). */}
        <div data-testid="backend-status" className="status" />
      </header>
      <main className="main" />
    </>
  );
}
