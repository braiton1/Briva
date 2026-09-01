import './ServiceScope.css'

const sections = [
  'Presentación',
  'Servicios o productos',
  'Beneficios',
  'Información del negocio',
  'Galería o ubicación',
  'Contacto y WhatsApp',
]

function ServiceScope() {
  return (
    <section className="service-scope" aria-labelledby="service-scope-title">
      <div className="service-scope__intro">
        <span>Qué significa hasta 6 secciones</span>
        <h2 id="service-scope-title">La información necesaria, sin contenido de relleno.</h2>
        <p>
          Una sección es cada bloque principal de contenido. Elegimos las que
          mejor expliquen tu negocio y organizamos todo para que resulte fácil
          de recorrer.
        </p>
      </div>

      <ol className="service-scope__list">
        {sections.map((section, index) => (
          <li key={section}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <strong>{section}</strong>
          </li>
        ))}
      </ol>

      <p className="service-scope__note">
        El encabezado y el pie de página están incluidos y no cuentan como
        secciones. Catálogos extensos, fichas internas, filtros, reservas y
        otras funciones especiales se cotizan aparte.
      </p>
    </section>
  )
}

export default ServiceScope
