function Header(){
    return(
    <header className="header">
      <nav className="nav">
        <a className="logo  nav-link"> Componente practico</a>
        <ul className="nav-menu">
          <li className="nav-menu-item">
            <a href="#comienzo" className="nav-menu-link nav-link">Inicio </a>
            </li>
          <li className="nav-menu-item">
            <a href="#Cards" className="nav-menu-link nav-link">Cartas</a>
            </li>
          <li className="nav-menu-item">
            <a href="#informacion" className="nav-menu-link nav-link">Informacion</a>
            </li>
          <li className="nav-menu-item">
            <a 
            target="_blank"
          rel="noreferrer"
          href="https://youtu.be/BLuGjSotM7k" className="nav-menu-link nav-link">Video</a>
            </li>
        </ul>
      </nav>
     </header>
    );
}

export default Header;