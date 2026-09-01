import './LegalPage.css'

type LegalPageProps = {
  page: 'condiciones' | 'privacidad'
}

function Conditions() {
  return (
    <>
      <span>Documento público · Briva</span>
      <h1>Condiciones del servicio</h1>
      <p className="legal-page__updated">Versión 1.1 · Agosto de 2026</p>
      <h2>1. Alcance del proyecto</h2>
      <p>Antes de comenzar, Briva y el cliente acuerdan por escrito las secciones, el contenido, las funciones, el precio y los materiales necesarios. Todo pedido que amplíe ese alcance podrá cotizarse por separado.</p>
      <h2>2. Material entregado por el cliente</h2>
      <p>El cliente debe proporcionar información cierta, datos de contacto, imágenes y demás recursos necesarios, y declara contar con autorización para utilizarlos. El plazo comienza cuando Briva recibe el material acordado.</p>
      <h2>3. Plazos y correcciones</h2>
      <p>La primera versión de una página inicial suele entregarse entre 7 y 10 días hábiles. El servicio incluye hasta dos rondas consolidadas de correcciones. Demoras en la entrega de información o decisiones del cliente pausan el plazo.</p>
      <h2>4. Revisión, aprobación y pago</h2>
      <p>El cliente recibe un enlace privado para revisar el trabajo. Una vez aplicadas las correcciones y aprobada la versión final, se abona el importe acordado y Briva prepara la publicación definitiva.</p>
      <h2>5. Dominio y servicios externos</h2>
      <p>El dominio se registra a nombre del cliente y se abona por separado. Correo profesional, reservas, pagos, licencias y otros servicios externos no están incluidos salvo que la propuesta indique lo contrario.</p>
      <h2>6. Publicación y garantía técnica</h2>
      <p>La publicación suele realizarse entre 1 y 3 días hábiles después de la aprobación y el pago. Briva corrige sin costo los errores técnicos propios de la entrega informados dentro de los 15 días posteriores a la publicación.</p>
      <h2>7. Propiedad y reutilización técnica</h2>
      <p>El cliente conserva la propiedad de su marca, fotografías, información y dominio. Puede utilizar permanentemente la página aprobada. Briva conserva el derecho de reutilizar componentes generales, estructuras y conocimientos técnicos que no contengan materiales privados del cliente.</p>
      <h2>8. Mantenimiento</h2>
      <p>El mantenimiento no es obligatorio. Los cambios posteriores pueden solicitarse individualmente o mediante un servicio de acompañamiento. Nuevas secciones, rediseños y funciones se cotizan aparte.</p>
      <h2>9. Resultados comerciales</h2>
      <p>Briva se compromete a construir y verificar el producto acordado, pero no puede garantizar una cantidad determinada de ventas, consultas, posiciones en buscadores ni resultados dependientes de terceros.</p>
      <h2>10. Portafolio</h2>
      <p>Briva solicitará autorización antes de publicar el nombre, las capturas o el enlace del proyecto de un cliente dentro de su portafolio.</p>
    </>
  )
}

function Privacy() {
  return (
    <>
      <span>Documento público · Briva</span>
      <h1>Política de privacidad</h1>
      <p className="legal-page__updated">Versión 1.1 · Agosto de 2026</p>
      <h2>1. Responsable</h2>
      <p>Briva utiliza los datos enviados desde su página para responder consultas comerciales. Podés contactarnos en contacto@briva.com.ar.</p>
      <h2>2. Datos que recopilamos</h2>
      <p>El formulario puede solicitar nombre, tipo de negocio, número de WhatsApp y una descripción del proyecto. No solicitamos datos sensibles mediante este formulario.</p>
      <h2>3. Finalidad</h2>
      <p>La información se utiliza exclusivamente para comprender y responder la consulta, preparar una orientación inicial y, si la persona decide avanzar, gestionar la relación comercial.</p>
      <h2>4. Servicios utilizados</h2>
      <p>El envío del formulario puede ser procesado por proveedores técnicos externos. Briva no vende los datos ni los utiliza para campañas promocionales sin autorización.</p>
      <h2>5. Conservación y seguridad</h2>
      <p>Conservamos la información durante el tiempo razonablemente necesario para atender la consulta y cumplir las obligaciones relacionadas. Aplicamos medidas técnicas razonables y eliminamos la información cuando deja de ser necesaria.</p>
      <h2>6. Derechos</h2>
      <p>La persona puede solicitar acceso, actualización, corrección o eliminación de sus datos escribiendo a contacto@briva.com.ar.</p>
      <h2>7. Sitios de clientes</h2>
      <p>Cuando Briva desarrolla una página para otro negocio, ese negocio es responsable del uso de las consultas que recibe. Cada proyecto que recopile datos debe contar con información de privacidad adaptada a su actividad.</p>
      <h2>8. Actualizaciones</h2>
      <p>Esta política puede actualizarse cuando cambien los servicios utilizados o la manera en que Briva trata la información. La versión vigente se publicará en esta página.</p>
    </>
  )
}

function LegalPage({ page }: LegalPageProps) {
  return (
    <main className="legal-page">
      <a className="legal-page__back" href="/">← Volver a Briva</a>
      <article>{page === 'condiciones' ? <Conditions /> : <Privacy />}</article>
      <footer>
        <a href="mailto:contacto@briva.com.ar">contacto@briva.com.ar</a>
        <a href={page === 'condiciones' ? '#/politica-de-privacidad' : '#/condiciones-del-servicio'}>
          {page === 'condiciones' ? 'Política de privacidad' : 'Condiciones del servicio'}
        </a>
      </footer>
    </main>
  )
}

export default LegalPage
