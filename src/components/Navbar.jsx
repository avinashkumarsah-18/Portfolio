const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

function Navbar({ brand }) {
  return (
    <header className="navbar-shell">
      <div className="navbar">
        <a className="brand-mark" href="#home" aria-label="Go to home section">
          <span>{brand}</span>
          <strong>Portfolio</strong>
        </a>
        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
