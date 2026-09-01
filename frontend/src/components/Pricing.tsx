import './Pricing.css'

const plans = [
  {
    eyebrow: 'Primeros 5 proyectos',
    name: 'Página web inicial',
    price: '$80.000',
    featured: true,
    items: [
      'Una página de hasta 6 secciones',
      'Hasta 8 imágenes optimizadas',
      'Adaptada a celulares',
      'WhatsApp o formulario básico',
      '2 rondas de correcciones',
      'Publicación inicial',
    ],
    action: 'Quiero mi página web',
  },
  {
    eyebrow: 'Para un alcance mayor',
    name: 'Proyecto personalizado',
    price: 'A cotizar',
    items: [
      'Catálogos y listados extensos',
      'Páginas y fichas internas',
      'Galerías o formularios especiales',
      'Filtros, reservas e integraciones',
      'Propuesta definida antes de comenzar',
    ],
    action: 'Contanos qué necesitás',
  },
]

function Pricing() {
  return (
    <section className="pricing" id="planes">
      <div className="pricing__heading">
        <span>Qué podés contratar</span>
        <h2>Una propuesta simple para empezar.</h2>
        <p>
          La oferta inicial cubre una página clara y profesional. Si el proyecto
          necesita más contenido o funciones, armamos una propuesta a medida.
        </p>
      </div>
      <div className="pricing__grid">
        {plans.map((plan) => (
          <article
            className={`pricing-card ${plan.featured ? 'pricing-card--featured' : ''}`}
            key={plan.name}
          >
            {plan.featured && (
              <strong className="pricing-card__badge">Oferta de lanzamiento</strong>
            )}
            <span>{plan.eyebrow}</span>
            <h3>{plan.name}</h3>
            <p>
              <small>{plan.price === 'A cotizar' ? '' : 'Precio final'}</small>
              {plan.price}
            </p>
            <ul>
              {plan.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <a href="#contacto">{plan.action}</a>
          </article>
        ))}
      </div>
      <div className="pricing__maintenance">
        <div>
          <span>Mantenimiento opcional</span>
          <strong>Desde $20.000 por mes</strong>
        </div>
        <p>
          Incluye una solicitud pequeña de cambios y una revisión básica de
          funcionamiento. No es obligatorio para conservar la página online.
        </p>
      </div>
      <p className="pricing__note">
        El dominio se registra a nombre del cliente y se abona por separado.
        Páginas internas, funciones adicionales y servicios externos se cotizan
        según cada proyecto.
      </p>
    </section>
  )
}

export default Pricing
