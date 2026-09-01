function Footer() {
  const currentYear = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footer__content">
        <div>
          <a className="footer__logo" href="/">
            Briva
          </a>

          <p>Experiencias digitales y herramientas de gestión para negocios que quieren avanzar.</p>
        </div>

        <nav className="footer__nav" aria-label="Navegación del pie de página">
          <a href="#servicios">Servicios</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#proceso">Cómo trabajamos</a>
          <a href="#contacto">Contacto</a>
          <a href="mailto:contacto@briva.com.ar">contacto@briva.com.ar</a>
          <a href="#/condiciones-del-servicio">Condiciones del servicio</a>
          <a href="#/politica-de-privacidad">Política de privacidad</a>
        </nav>
      </div>

      <div className="footer__bottom">
        <span>© {currentYear} Briva</span>
        <span>Diseñado y desarrollado con claridad.</span>
      </div>
    </footer>
  )
}

export default Footer
