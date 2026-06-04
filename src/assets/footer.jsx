function Footer() {
  return (
    <footer className="footer">

      <div className="footer-left">
        <img
          src="https://www.unemi.edu.ec/wp-content/uploads/2022/02/232902236_4280317158723996_4846900799971650882_n.jpg"
          alt="Logo Universidad"
          className="footer-logo"
        />
      </div>

      <div className="footer-center">
        <p>Componente practico</p>
      </div>

      <div className="footer-right">
        <a
          href="https://github.com/samueljimenez213"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>

        <a
          href="https://www.facebook.com/samuel.jimenezamaya/"
          target="_blank"
          rel="noreferrer"
        >
          Facebook
        </a>
      </div>

    </footer>
  );
}

export default Footer;