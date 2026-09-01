function Hero() {
  return (
    <section className="hero hero--text">
      <div className="hero__content hero__content--wide">
        <span className="hero__eyebrow">Diseño web para pequeños negocios</span>
        <h1>Diseño web pensado para convertir visitas en consultas.</h1>
        <div className="hero__bottom">
          <p>
            Creamos páginas web y catálogos claros, profesionales y adaptados a
            celulares para pequeños negocios de Mendoza.
          </p>
          <div className="hero__actions">
            <a className="hero__button" href="#proyectos">Ver proyectos</a>
            <a className="hero__portfolio-link" href="#planes">Ver oferta de lanzamiento</a>
          </div>
        </div>
        <ul className="hero__proof">
          <li>5 demos para recorrer</li>
          <li>Adaptado a celulares</li>
          <li>WhatsApp integrado</li>
          <li>Primeros 5 proyectos: $80.000</li>
        </ul>
      </div>
    </section>
  )
}

export default Hero
