import { useEffect, useMemo, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import './App.css'
import { supabase } from './lib/supabase'
import approvedHero from './assets/cerca-approved-hero-v1.webp'
import mobileLandscape from './assets/cerca-landscape-v1.webp'
import mascot from './assets/cerca-mascot-v2.webp'
import cleaningCard from './assets/cards/cerca-card-cleaning.png'
import electricityCard from './assets/cards/cerca-card-electricity.png'
import gardenCard from './assets/cards/cerca-card-garden.png'
import repairsCard from './assets/cards/cerca-card-repairs.png'

type Professional = {
  id: number
  name: string
  initials: string
  service: string
  rating: number
  reviews: number
  areas: string[]
  availability: string[]
  distance: string
  description: string
  verified: boolean
  response: string
  jobs: number
  color: string
  bio: string
  services: string[]
  memberSince: string
  references: number
}

type SortMode = 'trust' | 'distance'

type ContactStatus = 'contacted' | 'coordinating' | 'completed' | 'not_completed'

type ContactRecord = {
  id: string
  professionalId: number
  professionalName: string
  clientName: string
  clientEmail: string
  timing: ContactTiming
  requestedDate: string
  createdAt: string
  followUpAt: string
  status: ContactStatus
  reviewed: boolean
}

type ContactTiming = 'today' | 'this_week' | 'no_date' | 'specific_date'

type ReviewRecord = {
  id: string
  contactId: string
  professionalId: number
  clientName: string
  rating: number
  punctuality: number
  communication: number
  quality: number
  comment: string
  createdAt: string
}

type ClientProfile = {
  firstName: string
  lastName: string
}

const services = [
  'Limpieza doméstica',
  'Electricidad',
  'Plomería',
  'Jardinería',
  'Pintura',
  'Reparaciones',
]

const areas = [
  'Ciudad',
  'Cañada Seca',
  'Cuadro Benegas',
  'Cuadro Nacional',
  'El Cerrito',
  'El Nihuil',
  'El Sosneado',
  'Goudge',
  'Jaime Prats',
  'La Llave',
  'Las Paredes',
  'Las Malvinas',
  'Monte Comán',
  'Punta del Agua',
  'Rama Caída',
  'Real del Padre',
  'Villa Atuel',
  'Villa 25 de Mayo',
]

const professionals: Professional[] = [
  {
    id: 1,
    name: 'Mariela Gómez',
    initials: 'MG',
    service: 'Limpieza doméstica',
    rating: 4.9,
    reviews: 38,
    areas: ['Ciudad', 'Las Paredes', 'El Cerrito'],
    availability: ['Esta semana', 'La próxima semana'],
    distance: 'A 3,2 km de tu zona',
    description: 'Limpieza general y profunda de casas, departamentos y oficinas.',
    verified: true,
    response: 'Responde en menos de 1 hora',
    jobs: 54,
    color: '#e7c7a9',
    bio: 'Trabajo de forma responsable y ordenada. Antes de comenzar coordinamos las tareas, los horarios y los elementos necesarios para que no haya sorpresas.',
    services: ['Limpieza general', 'Limpieza profunda', 'Casas y departamentos', 'Oficinas pequeñas'],
    memberSince: 'Mayo de 2026',
    references: 2,
  },
  {
    id: 2,
    name: 'Carolina Sosa',
    initials: 'CS',
    service: 'Limpieza doméstica',
    rating: 4.8,
    reviews: 24,
    areas: ['Ciudad', 'Rama Caída', 'Las Paredes'],
    availability: ['Hoy', 'Esta semana'],
    distance: 'A 4,8 km de tu zona',
    description: 'Mantenimiento semanal, limpieza de alquileres y casas particulares.',
    verified: true,
    response: 'Responde en aproximadamente 2 horas',
    jobs: 31,
    color: '#b9d8cd',
    bio: 'Me especializo en mantener hogares y alquileres listos para recibir a sus habitantes. Organizo cada visita según las prioridades del cliente.',
    services: ['Mantenimiento semanal', 'Limpieza de alquileres', 'Cocinas y baños', 'Orden general'],
    memberSince: 'Junio de 2026',
    references: 2,
  },
  {
    id: 3,
    name: 'Laura Páez',
    initials: 'LP',
    service: 'Limpieza doméstica',
    rating: 4.7,
    reviews: 16,
    areas: ['Ciudad', 'Cuadro Nacional'],
    availability: ['Esta semana'],
    distance: 'A 6,1 km de tu zona',
    description: 'Limpieza por hora, vidrios, cocinas y preparación de propiedades.',
    verified: false,
    response: 'Responde durante el día',
    jobs: 19,
    color: '#d7cef0',
    bio: 'Realizo trabajos puntuales y por hora, con especial atención en cocinas, vidrios y preparación de propiedades.',
    services: ['Limpieza por hora', 'Vidrios', 'Cocinas', 'Preparación de propiedades'],
    memberSince: 'Julio de 2026',
    references: 1,
  },
  {
    id: 4,
    name: 'Martín Quiroga',
    initials: 'MQ',
    service: 'Electricidad',
    rating: 4.9,
    reviews: 42,
    areas: ['Ciudad', 'Las Paredes', 'Rama Caída', 'El Cerrito'],
    availability: ['Hoy', 'Esta semana'],
    distance: 'A 2,7 km de tu zona',
    description: 'Instalaciones, reparaciones domiciliarias y urgencias eléctricas.',
    verified: true,
    response: 'Responde en menos de 1 hora',
    jobs: 67,
    color: '#f0d28f',
    bio: 'Electricista domiciliario con experiencia en instalaciones y reparaciones. Primero reviso el problema y explico el trabajo necesario.',
    services: ['Instalaciones', 'Reparaciones domiciliarias', 'Tableros eléctricos', 'Diagnóstico de fallas'],
    memberSince: 'Abril de 2026',
    references: 2,
  },
  {
    id: 5,
    name: 'Diego Álvarez',
    initials: 'DA',
    service: 'Plomería',
    rating: 4.8,
    reviews: 29,
    areas: ['Ciudad', 'Cuadro Nacional', 'El Cerrito'],
    availability: ['Esta semana', 'La próxima semana'],
    distance: 'A 5 km de tu zona',
    description: 'Pérdidas de agua, grifería, sanitarios y mantenimiento general.',
    verified: true,
    response: 'Responde en aproximadamente 2 horas',
    jobs: 45,
    color: '#b8d4e7',
    bio: 'Trabajo en reparaciones de agua y mantenimiento domiciliario. Coordino previamente materiales, alcance y condiciones del servicio.',
    services: ['Pérdidas de agua', 'Grifería', 'Sanitarios', 'Mantenimiento general'],
    memberSince: 'Mayo de 2026',
    references: 2,
  },
]

function App() {
  const [service, setService] = useState('Limpieza doméstica')
  const [area, setArea] = useState('Ciudad')
  const [address, setAddress] = useState('')
  const [when, setWhen] = useState('Esta semana')
  const [searched, setSearched] = useState(true)
  const [searchMode, setSearchMode] = useState<'area' | 'address'>('area')
  const [sortMode, setSortMode] = useState<SortMode>('trust')
  const [selectedProfessional, setSelectedProfessional] = useState<Professional | null>(null)
  const [showRegistration, setShowRegistration] = useState(false)
  const [session, setSession] = useState<Session | null>(null)
  const [clientProfile, setClientProfile] = useState<ClientProfile | null>(null)
  const [authDraft, setAuthDraft] = useState({ fullName: '', email: '' })
  const [authState, setAuthState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [authMessage, setAuthMessage] = useState('')
  const [consultationSent, setConsultationSent] = useState(false)
  const [contactDraft, setContactDraft] = useState({ name: '', email: '', location: '', timing: 'this_week' as ContactTiming, date: '', message: '' })
  const [contacts, setContacts] = useState<ContactRecord[]>(() => JSON.parse(localStorage.getItem('cerca-contacts') ?? '[]'))
  const [reviews, setReviews] = useState<ReviewRecord[]>(() => JSON.parse(localStorage.getItem('cerca-reviews') ?? '[]'))
  const [activeContactId, setActiveContactId] = useState<string | null>(null)
  const [followUpOpen, setFollowUpOpen] = useState(false)
  const [reviewDraft, setReviewDraft] = useState({ rating: 5, punctuality: 5, communication: 5, quality: 5, comment: '' })

  useEffect(() => localStorage.setItem('cerca-contacts', JSON.stringify(contacts)), [contacts])
  useEffect(() => localStorage.setItem('cerca-reviews', JSON.stringify(reviews)), [reviews])

  useEffect(() => {
    if (!supabase) return

    async function loadAccount(nextSession: Session | null) {
      setSession(nextSession)
      if (!nextSession || !supabase) {
        setClientProfile(null)
        return
      }

      const { data: existingProfile } = await supabase
        .from('profiles')
        .select('first_name, last_name')
        .eq('id', nextSession.user.id)
        .maybeSingle()

      if (existingProfile) {
        setClientProfile({ firstName: existingProfile.first_name, lastName: existingProfile.last_name })
        return
      }

      const fullName = String(nextSession.user.user_metadata.full_name ?? '').trim()
      const [firstName = 'Cliente', ...lastNameParts] = fullName.split(/\s+/)
      const lastName = lastNameParts.join(' ') || 'Cerca'
      const { error } = await supabase.from('profiles').insert({
        id: nextSession.user.id,
        role: 'client',
        first_name: firstName,
        last_name: lastName,
      })

      if (!error) setClientProfile({ firstName, lastName })
    }

    void supabase.auth.getSession().then(({ data }) => loadAccount(data.session))
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      void loadAccount(nextSession)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  const results = useMemo(
    () =>
      professionals
        .filter((person) => person.service === service)
        .filter((person) => searchMode === 'address' || person.areas.includes(area))
        .filter((person) => when === 'No importa' || person.availability.includes(when))
        .sort((a, b) => {
          if (sortMode === 'distance') {
            return Number.parseFloat(a.distance.replace(',', '.').match(/[\d.]+/)?.[0] ?? '999')
              - Number.parseFloat(b.distance.replace(',', '.').match(/[\d.]+/)?.[0] ?? '999')
          }

          return b.rating * Math.log10(b.reviews + 1) - a.rating * Math.log10(a.reviews + 1)
        }),
    [service, area, when, searchMode, sortMode],
  )

  function submitSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSearched(true)
    requestAnimationFrame(() => document.querySelector('#resultados')?.scrollIntoView({ behavior: 'smooth' }))
  }

  function selectSearchMode(mode: 'area' | 'address') {
    setSearchMode(mode)
    setSearched(false)
  }

  function openProfile(person: Professional) {
    setSelectedProfessional(person)
    setConsultationSent(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function closeProfile() {
    setSelectedProfessional(null)
    requestAnimationFrame(() => document.querySelector('#resultados')?.scrollIntoView({ behavior: 'smooth' }))
  }

  const publicName = (name: string) => {
    const [firstName, lastName] = name.split(' ')
    return lastName ? `${firstName} ${lastName.charAt(0)}.` : firstName
  }

  function updateContact<K extends keyof typeof contactDraft>(field: K, value: (typeof contactDraft)[K]) {
    setContactDraft((current) => ({ ...current, [field]: value }))
  }

  async function requestAccess(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!supabase) {
      setAuthState('error')
      setAuthMessage('La conexión con Cerca todavía no está disponible.')
      return
    }

    const fullName = authDraft.fullName.trim()
    if (fullName.length < 3) return
    setAuthState('sending')
    setAuthMessage('')

    const { error } = await supabase.auth.signInWithOtp({
      email: authDraft.email.trim(),
      options: {
        emailRedirectTo: window.location.href,
        data: { full_name: fullName },
      },
    })

    if (error) {
      setAuthState('error')
      setAuthMessage('No pudimos enviar el acceso. Revisá el correo e intentá nuevamente.')
      return
    }

    setAuthState('sent')
    setAuthMessage('Te enviamos un enlace seguro. Abrilo desde tu correo para ingresar; no necesitás contraseña.')
  }

  function timingLabel(timing: ContactTiming, date: string) {
    if (timing === 'today') return 'Hoy'
    if (timing === 'this_week') return 'Esta semana'
    if (timing === 'no_date') return 'Sin fecha definida'
    return date ? new Date(`${date}T12:00:00`).toLocaleDateString('es-AR') : 'Fecha a coordinar'
  }

  function followUpDate(timing: ContactTiming, date: string) {
    const result = timing === 'specific_date' && date ? new Date(`${date}T12:00:00`) : new Date()
    result.setDate(result.getDate() + (timing === 'today' ? 2 : timing === 'this_week' ? 7 : timing === 'no_date' ? 14 : 2))
    return result
  }

  function startWhatsAppContact(event: React.FormEvent<HTMLFormElement>, person: Professional) {
    event.preventDefault()
    const clientName = contactDraft.name.trim()
    const clientEmail = contactDraft.email.trim().toLowerCase()
    if (contactDraft.timing === 'specific_date' && !contactDraft.date) return
    const timing = timingLabel(contactDraft.timing, contactDraft.date)
    const message = [
      `Hola ${publicName(person.name)}, te encontré en Cerca.`,
      `Mi nombre es ${clientName}.`,
      `Necesito: ${contactDraft.message}`,
      `Zona: ${contactDraft.location}`,
      `Cuándo: ${timing}`,
    ].join('\n')

    const followUpAt = followUpDate(contactDraft.timing, contactDraft.date)
    const record: ContactRecord = {
      id: crypto.randomUUID(),
      professionalId: person.id,
      professionalName: publicName(person.name),
      clientName,
      clientEmail,
      timing: contactDraft.timing,
      requestedDate: contactDraft.date,
      createdAt: new Date().toISOString(),
      followUpAt: followUpAt.toISOString(),
      status: 'contacted',
      reviewed: false,
    }
    setContacts((current) => [record, ...current])
    setActiveContactId(record.id)
    setConsultationSent(true)

    if (supabase) {
      void supabase.rpc('register_contact_lead', {
        p_client_name: clientName,
        p_client_email: clientEmail,
        p_professional_ref: person.id,
        p_professional_name: person.name,
        p_service_name: person.service,
        p_approximate_location: contactDraft.location.trim(),
        p_timing: contactDraft.timing,
        p_requested_date: contactDraft.timing === 'specific_date' ? contactDraft.date : null,
        p_description: contactDraft.message.trim(),
        p_follow_up_at: followUpAt.toISOString(),
      }).then(({ error }) => {
        if (error) console.error('No se pudo registrar el contacto en Supabase', error.message)
      })
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  function updateContactStatus(status: ContactStatus) {
    if (!activeContactId) return
    setContacts((current) => current.map((contact) => contact.id === activeContactId ? { ...contact, status } : contact))
  }

  function submitReview(event: React.FormEvent<HTMLFormElement>, person: Professional) {
    event.preventDefault()
    if (!session || !clientProfile) {
      setAuthState('idle')
      setAuthMessage('Verificá tu correo para publicar una opinión vinculada a este contacto.')
      setShowRegistration(true)
      return
    }
    if (!activeContactId) return
    const contact = contacts.find((item) => item.id === activeContactId)
    if (!contact || contact.status !== 'completed' || contact.reviewed) return

    const review: ReviewRecord = {
      id: crypto.randomUUID(),
      contactId: contact.id,
      professionalId: person.id,
      clientName: contact.clientName,
      ...reviewDraft,
      createdAt: new Date().toISOString(),
    }
    setReviews((current) => [review, ...current])
    setContacts((current) => current.map((item) => item.id === contact.id ? { ...item, reviewed: true } : item))
  }

  const activeContact = contacts.find((contact) => contact.id === activeContactId)
  const professionalReviews = selectedProfessional ? reviews.filter((review) => review.professionalId === selectedProfessional.id) : []
  const latestReview = activeContact ? reviews.find((review) => review.contactId === activeContact.id) : undefined

  function renderAccountDialog() {
    if (!showRegistration) return null

    return (
      <div className="auth-overlay" role="dialog" aria-modal="true" aria-labelledby="register-title" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowRegistration(false) }}>
        <div className="auth-dialog">
          <button className="dialog-close" type="button" onClick={() => setShowRegistration(false)} aria-label="Cerrar">×</button>
          <span className="eyebrow">Tu cuenta en Cerca</span>
          {session && clientProfile ? (
            <>
              <h2 id="register-title">Hola, {clientProfile.firstName}</h2>
              <p>Ingresaste con <strong>{session.user.email}</strong>. Cerca reutilizará estos datos en tus consultas y opiniones.</p>
              <button className="secondary-action account-signout" type="button" onClick={() => { if (supabase) void supabase.auth.signOut(); setShowRegistration(false) }}>Cerrar sesión</button>
            </>
          ) : (
            <>
              <h2 id="register-title">Ingresá a Cerca</h2>
              <p>Guardamos tu nombre y correo una sola vez. Te enviaremos un enlace seguro para ingresar sin contraseña.</p>
              <form onSubmit={requestAccess}>
                <label>Nombre y apellido<input type="text" value={authDraft.fullName} onChange={(event) => setAuthDraft({ ...authDraft, fullName: event.target.value })} placeholder="Ej.: María López" minLength={3} required /></label>
                <label>Correo electrónico<input type="email" value={authDraft.email} onChange={(event) => setAuthDraft({ ...authDraft, email: event.target.value })} placeholder="nombre@correo.com" required /></label>
                <button className="primary-button" type="submit" disabled={authState === 'sending' || authState === 'sent'}>{authState === 'sending' ? 'Enviando…' : authState === 'sent' ? 'Revisá tu correo' : 'Recibir enlace de acceso'}</button>
              </form>
              {authMessage && <p className={`auth-feedback auth-feedback--${authState}`} role="status">{authMessage}</p>}
              <small>Las opiniones nunca serán anónimas. Públicamente mostraremos solamente tu nombre y la inicial de tu apellido.</small>
            </>
          )}
        </div>
      </div>
    )
  }

  if (selectedProfessional) {
    const person = selectedProfessional
    return (
      <div className="app-shell profile-page">
        <header className="profile-site-header">
          <a className="brand" href="#" onClick={(event) => { event.preventDefault(); closeProfile() }} aria-label="Volver a Cerca">
            <svg className="brand-mark" viewBox="0 0 40 50" aria-hidden="true"><path d="M20 1C9.5 1 1 9.4 1 19.8c0 14.3 19 29.2 19 29.2s19-14.9 19-29.2C39 9.4 30.5 1 20 1Z" /><circle cx="20" cy="20" r="7.2" /></svg>
            <span className="brand-word">Cerca</span>
          </a>
          <button className="profile-back" type="button" onClick={closeProfile}>← Volver a resultados</button>
        </header>

        <main className="professional-profile">
          <section className="profile-hero-panel">
            <div className="profile-identity">
              <div className="profile-avatar profile-avatar--large" style={{ backgroundColor: person.color }}>{person.initials}</div>
              <div>
                <span className="eyebrow">{person.service}</span>
                <h1>{publicName(person.name)}</h1>
                <div className="profile-rating-line"><strong>★ {professionalReviews.length > 0 ? ((person.rating * person.reviews + professionalReviews.reduce((sum, review) => sum + review.rating, 0)) / (person.reviews + professionalReviews.length)).toFixed(1) : person.rating}</strong><span>{person.reviews + professionalReviews.length} opiniones verificadas</span></div>
                <p>{person.distance} · Trabaja en {person.areas.join(', ')}</p>
              </div>
            </div>
            <div className="profile-hero-actions">
              <span className="identity-badge">✓ Identidad verificada por Cerca</span>
              <button className="save-button" type="button" onClick={() => setShowRegistration(true)}>♡ Guardar profesional</button>
            </div>
          </section>

          <div className="profile-layout">
            <div className="profile-content">
              <section className="profile-block">
                <span className="eyebrow">Presentación</span>
                <h2>Sobre {publicName(person.name)}</h2>
                <p>{person.bio}</p>
              </section>

              <section className="profile-block">
                <span className="eyebrow">Servicios</span>
                <h2>Trabajos que realiza</h2>
                <div className="service-list">{person.services.map((item) => <span key={item}>✓ {item}</span>)}</div>
              </section>

              <section className="profile-block">
                <span className="eyebrow">Confianza</span>
                <h2>Información revisada por Cerca</h2>
                <div className="verification-grid">
                  <article><strong>Identidad</strong><span>DNI y validación personal revisados internamente.</span></article>
                  <article><strong>Contacto</strong><span>Teléfono y correo electrónico confirmados.</span></article>
                  <article><strong>{person.references} referencias</strong><span>Referencias laborales verificadas por el equipo.</span></article>
                  <article><strong>{person.jobs} contactos</strong><span>Consultas iniciadas mediante Cerca.</span></article>
                </div>
                <p className="verification-note">Cerca verifica identidad y referencias. Esto no reemplaza certificaciones técnicas ni garantiza el resultado de un trabajo.</p>
              </section>

              <section className="profile-block">
                <span className="eyebrow">Opiniones</span>
                <h2>Experiencias de clientes registrados</h2>
                <div className="reviews-list">
                  {professionalReviews.map((review) => (
                    <article key={review.id}><div><strong>{publicName(review.clientName)}</strong><span>★ {review.rating.toFixed(1)}</span></div><small>Contacto verificado · {new Date(review.createdAt).toLocaleDateString('es-AR')}</small><p>{review.comment}</p><em>Trabajo concretado mediante un contacto de Cerca</em></article>
                  ))}
                  <article><div><strong>María L.</strong><span>★ 5,0</span></div><small>Limpieza general · Agosto de 2026</small><p>Coordinamos todo con claridad y llegó en el horario acordado. El trabajo quedó muy bien.</p><em>Trabajo concretado mediante Cerca</em></article>
                  <article><div><strong>Guillermo R.</strong><span>★ 4,8</span></div><small>Servicio domiciliario · Julio de 2026</small><p>Buena comunicación y mucho cuidado al trabajar dentro de la casa.</p><em>Trabajo concretado mediante Cerca</em></article>
                </div>
              </section>
            </div>

            <aside className="consultation-card">
              <span className="eyebrow">Consulta directa</span>
              <h2>Hablá ahora por WhatsApp</h2>
              <p>No necesitás crear una cuenta para consultar. Registramos estos datos para comprobar que el contacto existió y cuidar la confianza de las opiniones.</p>
              <form onSubmit={(event) => startWhatsAppContact(event, person)}>
                <label>Tu nombre<input name="name" value={contactDraft.name} onChange={(event) => updateContact('name', event.target.value)} placeholder="Ej.: María" minLength={2} required /></label>
                <label>Tu correo electrónico<input name="email" type="email" value={contactDraft.email} onChange={(event) => updateContact('email', event.target.value)} placeholder="nombre@correo.com" required /><small>Lo usaremos para preguntarte si el trabajo se realizó y habilitar tu opinión. No se lo mostraremos al profesional.</small></label>
                <label>Zona o dirección aproximada<input name="location" value={contactDraft.location} onChange={(event) => updateContact('location', event.target.value)} placeholder="Ej.: Ciudad, San Rafael" required /></label>
                <fieldset className="timing-fieldset">
                  <legend>¿Cuándo lo necesitás?</legend>
                  <div className="timing-options">
                    {([['today', 'Hoy'], ['this_week', 'Esta semana'], ['no_date', 'Sin fecha'], ['specific_date', 'Elegir fecha']] as const).map(([value, label]) => (
                      <label key={value} className={contactDraft.timing === value ? 'is-selected' : ''}>
                        <input type="radio" name="timing" value={value} checked={contactDraft.timing === value} onChange={() => updateContact('timing', value)} />
                        <span>{label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                {contactDraft.timing === 'specific_date' && <label>Elegí una fecha<input name="date" type="date" min={new Date().toISOString().split('T')[0]} value={contactDraft.date} onChange={(event) => updateContact('date', event.target.value)} required /></label>}
                <label>Descripción del trabajo<textarea name="message" rows={5} value={contactDraft.message} onChange={(event) => updateContact('message', event.target.value)} placeholder="Contanos qué necesitás resolver" minLength={20} required /></label>
                <label className="contact-consent"><input type="checkbox" required /><span>Acepto que Cerca registre esta consulta y me envíe un correo de seguimiento. Contactar no confirma que el trabajo se haya realizado.</span></label>
                <button className="primary-button" type="submit">Continuar por WhatsApp</button>
                {consultationSent && activeContact && (
                  <div className="contact-tracking" role="status">
                    <p className="consultation-success"><strong>Contacto registrado.</strong> Ya podés coordinar directamente con {publicName(person.name)}.</p>
                    <p>El seguimiento está previsto para el <strong>{new Date(activeContact.followUpAt).toLocaleDateString('es-AR')}</strong>. Recién entonces podrá confirmarse el trabajo y habilitar una opinión.</p>
                    <button type="button" className="simulate-followup" onClick={() => setFollowUpOpen(true)}>Simular correo de seguimiento</button>
                  </div>
                )}
              </form>
            </aside>
          </div>
        </main>

        {renderAccountDialog()}

        {followUpOpen && activeContact && (
          <div className="auth-overlay" role="dialog" aria-modal="true" aria-labelledby="followup-title">
            <div className="auth-dialog followup-dialog">
              <button className="dialog-close" type="button" onClick={() => setFollowUpOpen(false)} aria-label="Cerrar">×</button>
              <span className="eyebrow">Seguimiento de Cerca</span>
              <h2 id="followup-title">¿Pudiste realizar el trabajo con {activeContact.professionalName}?</h2>
              <p>Tu respuesta nos ayuda a mantener experiencias reales y una reputación más justa.</p>
              <div className="followup-options">
                <button type="button" onClick={() => updateContactStatus('completed')}>Sí, se realizó</button>
                <button type="button" onClick={() => updateContactStatus('coordinating')}>Todavía coordinamos</button>
                <button type="button" onClick={() => updateContactStatus('not_completed')}>No se concretó</button>
              </div>

              {activeContact.status === 'coordinating' && <p className="followup-message">Entendido. Podríamos preguntarte nuevamente después de la nueva fecha que elijas.</p>}
              {activeContact.status === 'not_completed' && <p className="followup-message">Gracias por responder. Cerramos el seguimiento sin afectar la reputación automáticamente.</p>}
              {activeContact.status === 'completed' && !activeContact.reviewed && (
                <form className="review-form" onSubmit={(event) => submitReview(event, person)}>
                  <h3>Ayudá a {activeContact.professionalName} con una opinión real</h3>
                  <label>Calificación general<select value={reviewDraft.rating} onChange={(event) => setReviewDraft({ ...reviewDraft, rating: Number(event.target.value) })}>{[5,4,3,2,1].map((value) => <option key={value} value={value}>{value} estrellas</option>)}</select></label>
                  <div className="review-scores">
                    <label>Puntualidad<select value={reviewDraft.punctuality} onChange={(event) => setReviewDraft({ ...reviewDraft, punctuality: Number(event.target.value) })}>{[5,4,3,2,1].map((value) => <option key={value}>{value}</option>)}</select></label>
                    <label>Comunicación<select value={reviewDraft.communication} onChange={(event) => setReviewDraft({ ...reviewDraft, communication: Number(event.target.value) })}>{[5,4,3,2,1].map((value) => <option key={value}>{value}</option>)}</select></label>
                    <label>Calidad<select value={reviewDraft.quality} onChange={(event) => setReviewDraft({ ...reviewDraft, quality: Number(event.target.value) })}>{[5,4,3,2,1].map((value) => <option key={value}>{value}</option>)}</select></label>
                  </div>
                  <label>Comentario<textarea rows={4} minLength={15} value={reviewDraft.comment} onChange={(event) => setReviewDraft({ ...reviewDraft, comment: event.target.value })} placeholder="Contá cómo fue tu experiencia" required /></label>
                  <button className="primary-button" type="submit">Publicar opinión</button>
                </form>
              )}
              {(activeContact.reviewed || latestReview) && <p className="review-published">✓ Opinión publicada y vinculada a este contacto.</p>}
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Cerca, inicio">
          <svg className="brand-mark" viewBox="0 0 40 50" aria-hidden="true">
            <path d="M20 1C9.5 1 1 9.4 1 19.8c0 14.3 19 29.2 19 29.2s19-14.9 19-29.2C39 9.4 30.5 1 20 1Z" />
            <circle cx="20" cy="20" r="7.2" />
          </svg>
          <span className="brand-word">Cerca</span>
        </a>
        <nav aria-label="Navegación principal">
          <a href="#categorias">Categorías</a>
          <a href="#confianza">Referencias</a>
          <a href="#como-funciona">Para profesionales</a>
          <button className="nav-login" type="button" onClick={() => setShowRegistration(true)}>{session ? clientProfile?.firstName ?? 'Mi cuenta' : 'Ingresar'}</button>
          <button type="button" className="ghost-button">Sumate a Cerca</button>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <img className="hero-landscape" src={approvedHero} alt="" aria-hidden="true" />

          <div className="hero-layout">
            <div className="hero-copy">
              <span className="eyebrow">Servicios locales en San Rafael</span>
              <h1>Encontrá quién está cerca.</h1>
              <p>
                Personas de tu zona para resolver lo que necesitás, con referencias reales.
              </p>
            </div>

            <div className="hero-visual" id="categorias" aria-label="Categorías destacadas: limpieza, electricidad, jardinería y reparaciones">
              <div className="mobile-scene" aria-hidden="true">
                <img className="mobile-scene__landscape" src={mobileLandscape} alt="" />
                <svg className="mobile-routes" viewBox="0 0 390 650" preserveAspectRatio="none">
                  <path className="route route--cream" d="M108 166C153 140 230 140 282 170" />
                  <path className="route route--green" d="M35 188C93 209 104 267 68 306C25 354 48 423 113 436" />
                  <path className="route route--blue" d="M352 188C302 218 287 275 323 316C362 361 347 420 284 449" />
                  <path className="route route--cream" d="M72 518C126 576 252 580 321 510" />
                </svg>
                <img className="mobile-service-card mobile-service-card--cleaning" src={cleaningCard} alt="" />
                <img className="mobile-service-card mobile-service-card--electricity" src={electricityCard} alt="" />
                <img className="mobile-scene__mascot" src={mascot} alt="" />
                <img className="mobile-service-card mobile-service-card--garden" src={gardenCard} alt="" />
                <img className="mobile-service-card mobile-service-card--repairs" src={repairsCard} alt="" />
              </div>
            </div>
          </div>

          <div className="search-panel">
            <div className="search-mode" role="tablist" aria-label="Forma de buscar ubicación">
              <button
                className={searchMode === 'area' ? 'active' : ''}
                type="button"
                role="tab"
                aria-selected={searchMode === 'area'}
                onClick={() => selectSearchMode('area')}
              >
                Buscar por zona
              </button>
              <button
                className={searchMode === 'address' ? 'active' : ''}
                type="button"
                role="tab"
                aria-selected={searchMode === 'address'}
                onClick={() => selectSearchMode('address')}
              >
                Ingresar mi dirección
              </button>
            </div>

          <form className="search-card" onSubmit={submitSearch}>
            <label>
              <span>¿Qué necesitás?</span>
              <select value={service} onChange={(event) => setService(event.target.value)}>
                {services.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>
              <span>¿Dónde?</span>
              {searchMode === 'area' ? (
                <select value={area} onChange={(event) => setArea(event.target.value)}>
                  {areas.map((item) => <option key={item}>{item}</option>)}
                </select>
              ) : (
                <input
                  type="text"
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  placeholder="Ej.: Av. Mitre 850, San Rafael"
                  aria-label="Tu dirección en San Rafael"
                  required
                />
              )}
            </label>
            <label>
              <span>¿Cuándo?</span>
              <select value={when} onChange={(event) => setWhen(event.target.value)}>
                <option>Hoy</option>
                <option>Esta semana</option>
                <option>La próxima semana</option>
                <option>No importa</option>
              </select>
            </label>
            <button className="primary-button" type="submit">Buscar personas</button>
          </form>
          <p className={`address-note ${searchMode === 'address' ? 'visible' : ''}`} aria-hidden={searchMode !== 'address'}>
            {searchMode === 'address'
              ? 'Usaremos la dirección solamente para comprobar quién trabaja cerca. No se mostrará públicamente.'
              : '\u00a0'}
          </p>
          </div>

        </section>

        {searched && (
          <section className="results-section" id="resultados">
            <div className="results-heading">
              <div>
                <span className="eyebrow">Resultados relevantes</span>
                <h2>{results.length} {results.length === 1 ? 'persona puede' : 'personas pueden'} atenderte {searchMode === 'address' ? 'cerca de tu dirección' : `en ${area}`}</h2>
              </div>
              <div className="search-summary" aria-label="Resumen de tu búsqueda">
                <span>{service}</span>
                <span>{searchMode === 'address' ? 'Cerca de tu dirección' : area}</span>
                <span>{when}</span>
                <a href="#inicio">Modificar búsqueda</a>
              </div>
            </div>

            <div className="results-toolbar">
              <div>
                <strong>Ordenar resultados</strong>
                <p>La recomendación considera referencias, experiencia y actividad reciente.</p>
              </div>
              <div className="sort-options" aria-label="Ordenar resultados">
                <button className={sortMode === 'trust' ? 'active' : ''} type="button" onClick={() => setSortMode('trust')}>Mejor recomendados</button>
                <button className={sortMode === 'distance' ? 'active' : ''} type="button" onClick={() => setSortMode('distance')}>Más cercanos</button>
              </div>
            </div>

            {results.length > 0 ? (
              <div className="results-grid">
                {results.map((person, index) => (
                  <article className="profile-card" key={person.id}>
                    <div className="profile-topline">
                      <span className="ranking">Recomendación #{index + 1}</span>
                      {person.verified && <span className="verified">✓ Identidad verificada</span>}
                    </div>
                    <div className="profile-main">
                      <div className="profile-avatar" style={{ backgroundColor: person.color }} aria-hidden="true">{person.initials}</div>
                      <div>
                        <h3>{person.name}</h3>
                        <p className="service-name">{person.service}</p>
                        <div className="rating"><strong>★ {person.rating}</strong> <span>({person.reviews} opiniones)</span></div>
                      </div>
                    </div>
                    <p className="profile-description">{person.description}</p>
                    <div className="coverage-list" aria-label="Zonas donde trabaja">
                      {person.areas.slice(0, 3).map((item) => <span key={item}>{item}</span>)}
                    </div>
                    <div className="profile-facts">
                      <span><b>⌖</b><span><small>Distancia aproximada</small>{person.distance}</span></span>
                      <span><b>↗</b><span><small>Tiempo de respuesta</small>{person.response}</span></span>
                    </div>
                    <div className="profile-footer">
                      <span><strong>{person.jobs}</strong> consultas iniciadas</span>
                      <div className="profile-actions">
                        <button className="secondary-action" type="button" onClick={() => openProfile(person)}>Consultar disponibilidad</button>
                        <button className="profile-action" type="button" onClick={() => openProfile(person)}>Ver perfil</button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <span>⌖</span>
                <h3>Todavía no encontramos alguien compatible.</h3>
                <p>Probá ampliar la fecha o elegir una zona cercana.</p>
              </div>
            )}
          </section>
        )}

        <section className="how-section" id="como-funciona">
          <div className="section-heading compact">
            <div>
              <span className="eyebrow">Simple y local</span>
              <h2>Resolverlo debería ser fácil.</h2>
            </div>
          </div>
          <div className="steps-grid">
            <article><span>01</span><h3>Contanos qué necesitás</h3><p>Elegí el servicio, tu zona y una fecha aproximada.</p></article>
            <article><span>02</span><h3>Compará opciones reales</h3><p>Mostramos solamente personas que llegan hasta tu ubicación.</p></article>
            <article><span>03</span><h3>Contactá con confianza</h3><p>Revisá referencias y hablá directamente por WhatsApp.</p></article>
          </div>
        </section>

        <section className="safety-section" id="confianza">
          <div>
            <span className="eyebrow light">Confianza antes que cantidad</span>
            <h2>Quien trabaja bien, gana visibilidad.</h2>
          </div>
          <p>
            El ranking considera opiniones verificadas, cumplimiento, actividad y calidad del perfil.
            Los reclamos reiterados activan una revisión para cuidar la calidad de la comunidad.
          </p>
        </section>
      </main>

      <footer>
        <div className="brand footer-brand">
          <svg className="brand-mark" viewBox="0 0 40 50" aria-hidden="true">
            <path d="M20 1C9.5 1 1 9.4 1 19.8c0 14.3 19 29.2 19 29.2s19-14.9 19-29.2C39 9.4 30.5 1 20 1Z" />
            <circle cx="20" cy="20" r="7.2" />
          </svg>
          <span className="brand-word">Cerca</span>
        </div>
        <p>Un producto local creado por Briva.</p>
        <span>Prototipo V1 · San Rafael, Mendoza</span>
      </footer>
      {renderAccountDialog()}
    </div>
  )
}

export default App
