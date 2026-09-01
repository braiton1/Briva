import { useEffect, useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import cauce1 from "./assets/cauce-1.jpg";
import cauce2 from "./assets/cauce-2.jpg";
import cauce3 from "./assets/cauce-3.jpg";
import cauce4 from "./assets/cauce-4.jpg";
import atuel1 from "./assets/atuel-1.jpg";
import atuel2 from "./assets/atuel-2.jpg";
import atuel3 from "./assets/atuel-3.jpg";
import atuel4 from "./assets/atuel-4.jpg";
import olivo1 from "./assets/olivo-1.jpg";
import olivo2 from "./assets/olivo-2.jpg";
import olivo3 from "./assets/olivo-3.jpg";
import olivo4 from "./assets/olivo-4.jpg";
import diamante1 from "./assets/diamante-1.jpg";
import diamante2 from "./assets/diamante-2.jpg";
import diamante3 from "./assets/diamante-3.jpg";
import diamante4 from "./assets/diamante-4.jpg";
import heroMain from "./assets/hero-main-v2.jpg";
import "./App.css";

type Cabin = {
  slug: string;
  name: string;
  tagline: string;
  guests: number;
  rooms: number;
  beds: number;
  baths: number;
  description: string;
  features: string[];
  images: string[];
  tone: string;
};

const phone = "5492604559068";
const cabins: Cabin[] = [
  {
    slug: "cauce",
    name: "Cabaña Cauce",
    tagline: "Un refugio íntimo para dos",
    guests: 2,
    rooms: 1,
    beds: 1,
    baths: 1,
    description:
      "Piedra, madera y una galería privada para bajar el ritmo después de recorrer bodegas y paisajes sanrafaelinos.",
    features: [
      "Hidromasaje exterior",
      "Cocina equipada",
      "Deck privado",
      "Aire frío-calor",
      "Wi-Fi",
      "Parrilla",
    ],
    images: [cauce1, cauce2, cauce3, cauce4],
    tone: "#8d5f45",
  },
  {
    slug: "atuel",
    name: "Cabaña Atuel",
    tagline: "Espacio para compartir en familia",
    guests: 5,
    rooms: 2,
    beds: 4,
    baths: 1,
    description:
      "Ambientes amplios, dormitorio familiar y una galería protegida para disfrutar San Rafael con grandes y chicos.",
    features: [
      "Dos dormitorios",
      "Hogar a leña",
      "Cocina completa",
      "Juegos de mesa",
      "Cochera",
      "Parrilla",
    ],
    images: [atuel1, atuel2, atuel3, atuel4],
    tone: "#697b55",
  },
  {
    slug: "olivo",
    name: "Cabaña Olivo",
    tagline: "Circulación cómoda y acceso en planta baja",
    guests: 3,
    rooms: 1,
    beds: 2,
    baths: 1,
    description:
      "Una unidad en planta baja, con circulaciones amplias y acceso sin escalones, rodeada por la calma de los olivos.",
    features: [
      "Acceso sin escalones",
      "Circulaciones amplias",
      "Galería sombreada",
      "Cocina equipada",
      "Wi-Fi",
      "Cochera",
    ],
    images: [olivo1, olivo2, olivo3, olivo4],
    tone: "#7a8158",
  },
  {
    slug: "diamante",
    name: "Cabaña Diamante",
    tagline: "Más espacio, la misma tranquilidad",
    guests: 6,
    rooms: 3,
    beds: 5,
    baths: 2,
    description:
      "La unidad más amplia del complejo, con grandes visuales, terraza y sectores pensados para reunirse sin perder privacidad.",
    features: [
      "Tres dormitorios",
      "Dos baños",
      "Terraza panorámica",
      "Parrilla cubierta",
      "Hogar a leña",
      "Cocina completa",
    ],
    images: [diamante1, diamante2, diamante3, diamante4],
    tone: "#59483f",
  },
];

function whatsapp(message: string) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function formatLocalDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function addDays(date: string, amount: number) {
  const base = date ? new Date(`${date}T12:00:00`) : new Date();
  base.setDate(base.getDate() + amount);
  return formatLocalDate(base);
}

function plural(value: number, singular: string, pluralText: string) {
  return `${value} ${value === 1 ? singular : pluralText}`;
}

function SearchBox({ fixedCabin }: { fixedCabin?: Cabin }) {
  const today = formatLocalDate(new Date());
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState("2");
  const [slug, setSlug] = useState(fixedCabin?.slug ?? "");
  const selectedCabin =
    fixedCabin ?? cabins.find((cabin) => cabin.slug === slug);
  const maxGuests = selectedCabin?.guests ?? 6;
  const compatibleCabins = cabins.filter(
    (cabin) => cabin.guests >= Number(guests),
  );
  const minimumDeparture = addDays(arrival || today, 1);

  function handleArrival(value: string) {
    setArrival(value);
    if (departure && departure <= value) setDeparture("");
  }

  function handleGuests(value: string) {
    setGuests(value);
    if (!fixedCabin && selectedCabin && selectedCabin.guests < Number(value)) {
      setSlug("");
    }
  }

  function handleCabin(value: string) {
    setSlug(value);
    const cabin = cabins.find((item) => item.slug === value);
    if (cabin && Number(guests) > cabin.guests) {
      setGuests(String(cabin.guests));
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const chosen = fixedCabin ?? cabins.find((cabin) => cabin.slug === slug);
    const unit = chosen ? chosen.name : "alguna de sus cabañas";
    window.open(
      whatsapp(
        `Hola, quisiera consultar disponibilidad para ${unit}.\nIngreso: ${arrival}\nSalida: ${departure}\nHuéspedes: ${guests}`,
      ),
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <div className="search-wrap">
      <form
        className={fixedCabin ? "search search--compact" : "search"}
        onSubmit={submit}
      >
        <label>
          Ingreso
          <input
            type="date"
            value={arrival}
            min={today}
            onChange={(event) => handleArrival(event.target.value)}
            required
          />
        </label>
        <label>
          Salida
          <input
            type="date"
            value={departure}
            min={minimumDeparture}
            onChange={(event) => setDeparture(event.target.value)}
            required
          />
        </label>
        <label>
          Huéspedes
          <select
            value={guests}
            onChange={(event) => handleGuests(event.target.value)}
          >
            {Array.from({ length: maxGuests }, (_, index) => index + 1).map(
              (number) => (
                <option key={number}>{number}</option>
              ),
            )}
          </select>
        </label>
        {!fixedCabin && (
          <label>
            Cabaña
            <select
              value={slug}
              onChange={(event) => handleCabin(event.target.value)}
            >
              <option value="">Recomiéndenme una</option>
              {compatibleCabins.map((cabin) => (
                <option value={cabin.slug} key={cabin.slug}>
                  {cabin.name}
                </option>
              ))}
            </select>
          </label>
        )}
        <button>Consultar disponibilidad</button>
      </form>
      <p className="search__notice">
        La consulta no confirma la reserva. Te responderemos por WhatsApp para
        validar disponibilidad.
      </p>
    </div>
  );
}

function Header() {
  return (
    <header className="header">
      <div className="shell header__inner">
        <a className="brand" href="#inicio">
          Cabañas del Sur
        </a>
        <nav>
          <a href="#cabanas">Cabañas</a>
          <a href="#servicios">Servicios</a>
          <a href="#ubicacion">San Rafael</a>
        </nav>
        <a className="header__cta" href="#consultar">
          Consultar
        </a>
      </div>
    </header>
  );
}

function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero" id="inicio">
          <img
            src={heroMain}
            alt="Complejo de cabañas entre los paisajes de San Rafael"
          />
          <div className="hero__shade" />
          <div className="shell hero__copy">
            <p className="eyebrow">San Rafael · Mendoza</p>
            <h1>
              Cuatro maneras
              <br />
              de descansar.
            </h1>
            <p>
              Un complejo de cabañas entre olivos, montañas y caminos que
              invitan a descubrir el sur mendocino.
            </p>
            <a className="button button--cream" href="#cabanas">
              Conocer las cabañas
            </a>
          </div>
        </section>

        <section className="shell consult" id="consultar">
          <div className="consult__intro">
            <span>Encontrá tu lugar</span>
            <p>
              Elegí fechas, cantidad de huéspedes y la cabaña que más te guste.
              La consulta continúa por WhatsApp.
            </p>
          </div>
          <SearchBox />
        </section>

        <section className="shell cabins" id="cabanas">
          <div className="section-title">
            <p className="eyebrow">Nuestras cabañas</p>
            <h2>Una estadía para cada viaje.</h2>
            <p>
              Cuatro unidades independientes con identidad, capacidad y
              equipamiento diferentes.
            </p>
          </div>
          <div className="cabins__grid">
            {cabins.map((cabin) => (
              <article
                className="cabin"
                key={cabin.slug}
                style={{ "--tone": cabin.tone } as CSSProperties}
              >
                <a href={`#cabana/${cabin.slug}`} className="cabin__image">
                  <img src={cabin.images[0]} alt={cabin.name} />
                  <span>Hasta {cabin.guests} huéspedes</span>
                </a>
                <div className="cabin__body">
                  <p>{cabin.tagline}</p>
                  <h3>{cabin.name}</h3>
                  <div className="cabin__meta">
                    <span>{plural(cabin.rooms, "dorm.", "dorm.")}</span>
                    <span>{plural(cabin.beds, "cama", "camas")}</span>
                    <span>{plural(cabin.baths, "baño", "baños")}</span>
                  </div>
                  <a href={`#cabana/${cabin.slug}`}>
                    Ver ficha y fotos <b>→</b>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="services" id="servicios">
          <div className="shell">
            <div className="section-title section-title--light">
              <p className="eyebrow">Todo el complejo</p>
              <h2>Lo necesario para llegar y disfrutar.</h2>
            </div>
            <div className="services__grid">
              {[
                [
                  "01",
                  "Piscina y solárium",
                  "Un espacio compartido para refrescarse durante los días cálidos.",
                ],
                [
                  "02",
                  "Parque y parrillas",
                  "Verde, sombra y sectores propios para comer al aire libre.",
                ],
                [
                  "03",
                  "Atención directa",
                  "Coordinación de la llegada y recomendaciones por WhatsApp.",
                ],
                [
                  "04",
                  "Estacionamiento",
                  "Un lugar dentro del predio para cada cabaña.",
                ],
              ].map((item) => (
                <article key={item[0]}>
                  <span>{item[0]}</span>
                  <h3>{item[1]}</h3>
                  <p>{item[2]}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="shell practical">
          <div className="section-title">
            <p className="eyebrow">Información práctica</p>
            <h2>Todo claro antes de viajar.</h2>
            <p>
              Datos de referencia para mostrar cómo un alojamiento puede
              resolver las dudas frecuentes antes de recibir una consulta.
            </p>
          </div>
          <div className="practical__grid">
            {[
              ["Ingreso", "Desde las 15:00"],
              ["Salida", "Hasta las 10:00"],
              ["Ropa blanca", "Incluida en la estadía"],
              ["Conectividad", "Wi-Fi en todo el predio"],
              ["Mascotas", "Consultar antes de reservar"],
              ["Reserva", "Se confirma con una seña"],
            ].map((item) => (
              <article key={item[0]}>
                <span>{item[0]}</span>
                <strong>{item[1]}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="shell location" id="ubicacion">
          <div>
            <p className="eyebrow">Desde San Rafael</p>
            <h2>Una base tranquila para salir a explorar.</h2>
            <p>
              Cerca de la ciudad y conectados con los caminos hacia Valle
              Grande, Los Reyunos, bodegas y experiencias del sur mendocino.
            </p>
            <small>
              Ubicación y tiempos referenciales creados para esta demostración.
            </small>
          </div>
          <div className="location__aside">
            <div
              className="location__map"
              role="img"
              aria-label="Mapa referencial del complejo y atractivos de San Rafael"
            >
              <span className="map__road map__road--one" />
              <span className="map__road map__road--two" />
              <span className="map__point map__point--cabins">
                <b /> Cabañas del Sur
              </span>
              <span className="map__point map__point--city">San Rafael</span>
              <span className="map__point map__point--valley">
                Valle Grande
              </span>
            </div>
            <div className="distances">
              {[
                ["Centro de San Rafael", "12 min"],
                ["Bodegas y olivícolas", "15 min"],
                ["Valle Grande", "35 min"],
                ["Los Reyunos", "45 min"],
              ].map((item) => (
                <p key={item[0]}>
                  <span>{item[0]}</span>
                  <strong>{item[1]}</strong>
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="final">
          <p className="eyebrow">Tu próxima estadía</p>
          <h2>
            Contanos cuándo venís.
            <br />
            Nosotros te ayudamos a elegir.
          </h2>
          <a className="button button--cream" href="#consultar">
            Consultar fechas
          </a>
        </section>
      </main>
      <Footer />
      <FloatingWhatsapp />
    </>
  );
}

function Gallery({ cabin }: { cabin: Cabin }) {
  const [activeImage, setActiveImage] = useState<number | null>(null);

  useEffect(() => {
    if (activeImage === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveImage(null);
      if (event.key === "ArrowRight") {
        setActiveImage((current) =>
          current === null ? 0 : (current + 1) % cabin.images.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setActiveImage((current) =>
          current === null
            ? 0
            : (current - 1 + cabin.images.length) % cabin.images.length,
        );
      }
    };
    document.body.classList.add("lightbox-open");
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.classList.remove("lightbox-open");
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeImage, cabin.images.length]);

  function move(direction: number) {
    setActiveImage((current) =>
      current === null
        ? 0
        : (current + direction + cabin.images.length) % cabin.images.length,
    );
  }

  return (
    <>
      <section className="shell gallery" aria-label={`Fotos de ${cabin.name}`}>
        {cabin.images.map((image, index) => (
          <button
            className={index === 0 ? "gallery__large" : ""}
            type="button"
            key={image}
            onClick={() => setActiveImage(index)}
            aria-label={`Ampliar foto ${index + 1} de ${cabin.images.length}`}
          >
            <img
              src={image}
              alt={
                index === 0
                  ? `Exterior de ${cabin.name}`
                  : `Ambiente ${index + 1} de ${cabin.name}`
              }
            />
            <span>Ver foto</span>
          </button>
        ))}
      </section>
      {activeImage !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Galería de ${cabin.name}`}
          onClick={() => setActiveImage(null)}
        >
          <button
            className="lightbox__close"
            type="button"
            onClick={() => setActiveImage(null)}
            aria-label="Cerrar galería"
          >
            ×
          </button>
          <button
            className="lightbox__arrow lightbox__arrow--previous"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              move(-1);
            }}
            aria-label="Foto anterior"
          >
            ←
          </button>
          <div
            className="lightbox__content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={cabin.images[activeImage]}
              alt={`Foto ${activeImage + 1} de ${cabin.name}`}
            />
            <span>
              {activeImage + 1} de {cabin.images.length}
            </span>
          </div>
          <button
            className="lightbox__arrow lightbox__arrow--next"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              move(1);
            }}
            aria-label="Foto siguiente"
          >
            →
          </button>
        </div>
      )}
    </>
  );
}

function CabinDetail({ cabin }: { cabin: Cabin }) {
  const cabinIndex = cabins.findIndex((item) => item.slug === cabin.slug);
  const nextCabin = cabins[(cabinIndex + 1) % cabins.length];

  return (
    <>
      <Header />
      <main className="detail">
        <section className="detail__hero">
          <img src={cabin.images[0]} alt={cabin.name} />
          <div className="detail__shade" />
          <div className="shell detail__copy">
            <a href="#cabanas">← Todas las cabañas</a>
            <p>{cabin.tagline}</p>
            <h1>{cabin.name}</h1>
          </div>
        </section>
        <section className="shell detail__intro" id="consultar">
          <div>
            <p className="eyebrow">Tu espacio en San Rafael</p>
            <h2>{cabin.description}</h2>
            <div className="detail__meta">
              <span>{plural(cabin.guests, "huésped", "huéspedes")}</span>
              <span>{plural(cabin.rooms, "dormitorio", "dormitorios")}</span>
              <span>{plural(cabin.beds, "cama", "camas")}</span>
              <span>{plural(cabin.baths, "baño", "baños")}</span>
            </div>
          </div>
          <SearchBox fixedCabin={cabin} />
        </section>
        <Gallery cabin={cabin} />
        <section className="shell detail__features">
          <div>
            <p className="eyebrow">Equipamiento</p>
            <h2>Todo preparado para tu llegada.</h2>
          </div>
          <ul>
            {cabin.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>
        <a className="next-cabin" href={`#cabana/${nextCabin.slug}`}>
          <span>Seguir recorriendo</span>
          <strong>{nextCabin.name}</strong>
          <b>Ver siguiente cabaña →</b>
        </a>
        <section className="detail__cta">
          <h2>¿Querés consultar por {cabin.name}?</h2>
          <a
            href={whatsapp(
              `Hola, quisiera consultar disponibilidad para ${cabin.name}.`,
            )}
            target="_blank"
            rel="noreferrer"
          >
            Hablar por WhatsApp
          </a>
        </section>
      </main>
      <Footer />
      <FloatingWhatsapp cabin={cabin} />
    </>
  );
}

function FloatingWhatsapp({ cabin }: { cabin?: Cabin }) {
  const message = cabin
    ? `Hola, quisiera consultar disponibilidad para ${cabin.name}.`
    : "Hola, quisiera consultar por una estadía en Cabañas del Sur.";
  return (
    <a
      className="floating-whatsapp"
      href={whatsapp(message)}
      target="_blank"
      rel="noreferrer"
      aria-label="Consultar por WhatsApp"
    >
      <span>WhatsApp</span>
      <b>↗</b>
    </a>
  );
}

function Footer() {
  return (
    <footer>
      <div className="shell footer__top">
        <div>
          <strong>Cabañas del Sur</strong>
          <p>
            Complejo ficticio creado para demostrar una solución web de Briva.
          </p>
        </div>
        <a href="https://www.briva.com.ar">Volver a Briva ↗</a>
      </div>
      <div className="shell footer__bottom">
        <span>Proyecto conceptual · San Rafael, Mendoza</span>
        <span>Diseñado por Briva</span>
      </div>
    </footer>
  );
}

function App() {
  const [route, setRoute] = useState(location.hash);
  useEffect(() => {
    const handleRoute = () => {
      setRoute(location.hash);
      window.scrollTo(0, 0);
    };
    addEventListener("hashchange", handleRoute);
    return () => removeEventListener("hashchange", handleRoute);
  }, []);
  const slug = route.match(/^#cabana\/(.+)$/)?.[1];
  const cabin = cabins.find((item) => item.slug === slug);
  return cabin ? <CabinDetail cabin={cabin} /> : <Home />;
}

export default App;
