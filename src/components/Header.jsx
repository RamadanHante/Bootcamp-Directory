function Header() {
  return (
    <header className="header">
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">B</span>
          <span>Bootcamp Directory</span>
        </div>
        <span className="header-tag">LEARNING COMMUNITY</span>
      </nav>
      <div className="hero">
        <span className="hero-label">WELCOME TO OUR COMMUNITY</span>
        <h1>
          Discover Our <span>Talented Students</span>
        </h1>
        <p>
          Connect with learners, explore their skills, and discover
          different areas of specialization.
        </p>
      </div>
    </header>
  );
}
export default Header;
