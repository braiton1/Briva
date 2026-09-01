import './Faq.css'

const questions = [
  {
    question: '¿Qué significa una sección?',
    answer: 'Es cada bloque principal de contenido, como presentación, servicios, beneficios, galería, ubicación o contacto. El encabezado y el pie de página están incluidos y no cuentan como secciones.',
  },
  {
    question: '¿Qué necesito entregar?',
    answer: 'La información principal del negocio, servicios, datos de contacto, ubicación, redes sociales e imágenes disponibles. No necesitás tener todo perfectamente redactado: te ayudamos a ordenarlo y adaptarlo para la web.',
  },
  {
    question: '¿Cuánto demora?',
    answer: 'La primera versión suele estar disponible entre 7 y 10 días hábiles desde que recibimos todo el material necesario. Después realizamos hasta dos rondas de correcciones.',
  },
  {
    question: '¿Cuándo se abona?',
    answer: 'Primero recibís un enlace privado para revisar la página. Después de las correcciones y tu aprobación, abonás el proyecto y realizamos la publicación definitiva.',
  },
  {
    question: '¿El dominio queda a mi nombre?',
    answer: 'Sí. El dominio se registra con los datos del titular del negocio, le pertenece al cliente y se abona por separado según el valor vigente.',
  },
  {
    question: '¿Qué pasa si necesito más contenido o funciones?',
    answer: 'Si necesitás páginas internas, catálogos, galerías especiales, filtros, reservas u otras funciones, armamos una propuesta personalizada antes de comenzar.',
  },
  {
    question: '¿Necesito pagar mantenimiento todos los meses?',
    answer: 'No. Podés solicitar cambios de manera individual o contratar acompañamiento mensual. El mantenimiento no es obligatorio para conservar tu página online.',
  },
  {
    question: '¿La página garantiza ventas o aparecer primero en Google?',
    answer: 'No podemos prometer resultados comerciales ni una posición específica en Google. Entregamos una página clara, rápida y preparada para ser encontrada, pero los resultados también dependen de la propuesta del negocio, su difusión y la competencia.',
  },
]

function Faq() {
  return (
    <section className="faq" aria-labelledby="faq-title">
      <div className="faq__heading">
        <span>Preguntas frecuentes</span>
        <h2 id="faq-title">Lo importante, antes de empezar.</h2>
      </div>
      <div className="faq__list">
        {questions.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export default Faq
