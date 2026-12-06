import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Clock3,
  Compass,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  ShieldCheck,
  Sparkles,
  Sun,
  TentTree,
  Waves,
  Wind,
  X,
  Youtube,
} from 'lucide-react';
import packages from '@/data/packages.json';

type PackageData = (typeof packages)[number];

type Route =
  | { page: 'home' }
  | { page: 'detail'; id: string };

function publicAsset(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}

const logoImage = publicAsset('/WhatsApp_Image_2026-12-04_at_10.36.55_AM.jpeg');
const heroImage = publicAsset('/WhatsApp_Image_2026-12-04_at_10.38.09_AM.jpeg');
const coastalImage = 'https://images.pexels.com/photos/41027432/pexels-photo-41027432.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const whatsappNumber = '51902702302';
const instagramUrl = 'https://www.instagram.com/ocean_adventure.5?utm_source=qr&bqrl=MTVhaG5scnYxcjdldA==';
const tiktokUrl = 'https://www.tiktok.com/@tikoyiko835?is_from_webapp=1&sender_device=pc';
const emailAddress = 'ocean.aadventure@gmail.com';

function parseRoute(): Route {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash.startsWith('paquete/')) {
    return { page: 'detail', id: hash.replace('paquete/', '') };
  }
  return { page: 'home' };
}

function whatsappLink(packageName?: string) {
  const message = packageName
    ? `Hola Ocean Adventure, quiero reservar el paquete ${packageName}. ¿Podrían ayudarme con disponibilidad y horarios?`
    : 'Hola Ocean Adventure, quiero conocer sus experiencias acuáticas en Cerro Azul.';
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function App() {
  const [route, setRoute] = useState<Route>(parseRoute);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = parseRoute();
      setRoute(nextRoute);
      setMenuOpen(false);
      window.setTimeout(() => {
        const sectionId = window.location.hash.replace(/^#/, '');
        const section = nextRoute.page === 'home' && sectionId && sectionId !== 'inicio'
          ? document.getElementById(sectionId)
          : null;
        section?.scrollIntoView({ behavior: 'smooth' });
        if (!section) window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 0);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const selectedPackage = useMemo(
    () => (route.page === 'detail' ? packages.find((item) => item.id === route.id) : undefined),
    [route],
  );

  return (
    <div className="site-shell">
      <Header menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((open) => !open)} />
      {route.page === 'detail' && selectedPackage ? (
        <PackageDetail packageData={selectedPackage} />
      ) : (
        <Home />
      )}
      <Footer />
    </div>
  );
}

function Header({ menuOpen, onToggleMenu }: { menuOpen: boolean; onToggleMenu: () => void }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#inicio" aria-label="Ocean Adventure, volver al inicio">
          <span className="brand-logo-image"><img src={logoImage} alt="" /></span>
          <span className="brand-copy">
            <strong>OCEAN</strong>
            <em>ADVENTURE</em>
          </span>
        </a>

        <button className="menu-button" onClick={onToggleMenu} aria-label="Abrir menú" aria-expanded={menuOpen}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegación principal">
          <a href="#experiencias">Experiencias</a>
          <a href="#cerro-azul">Cerro Azul</a>
          <a href="#contacto">Contacto</a>
          <a className="nav-whatsapp" href={whatsappLink()} target="_blank" rel="noreferrer">
            <MessageCircle size={17} /> Reservar ahora
          </a>
        </nav>
      </div>
    </header>
  );
}

function Home() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <Experiences />
      <CerroAzul />
      <ReservationCta />
    </main>
  );
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-watermark" aria-hidden="true">CERRO AZUL</div>
      <div className="hero-image-wrap">
        <img src={heroImage} alt="Experiencias de Ocean Adventure sobre el mar" className="hero-image" />
        <div className="hero-image-overlay" />
      </div>
      <div className="container hero-content">
        <div className="hero-copy">
          <p className="eyebrow light"><span className="eyebrow-dot" /> Agencia de deportes acuáticos</p>
          <h1>El mar es tuyo.<br /><span>Hazlo aventura.</span></h1>
          <p className="hero-description">Vive Cerro Azul desde el agua con experiencias que despiertan tu lado más libre.</p>
          <div className="hero-actions">
            <a className="button button-yellow" href="#experiencias">Explorar experiencias <ArrowRight size={18} /></a>
            <a className="text-link light-link" href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Escríbenos por WhatsApp</a>
          </div>
        </div>
        <div className="hero-note">
          <span className="hero-note-icon"><MapPin size={18} /></span>
          <div><strong>Cerro Azul, Cañete</strong><span>Una costa para recordar</span></div>
        </div>
      </div>
      <a className="scroll-cue" href="#experiencias" aria-label="Ir a experiencias"><span>Descubre</span><ChevronDown size={18} /></a>
    </section>
  );
}

function TrustBar() {
  const items = [
    { icon: ShieldCheck, title: 'Experiencias seguras', text: 'Guías y equipo preparado' },
    { icon: Compass, title: 'Destino local', text: 'Vive Cerro Azul de verdad' },
    { icon: Sparkles, title: 'Momentos únicos', text: 'Para compartir y recordar' },
  ];

  return (
    <section className="trust-bar">
      <div className="container trust-grid">
        {items.map(({ icon: Icon, title, text }) => (
          <div className="trust-item" key={title}>
            <span className="trust-icon"><Icon size={21} /></span>
            <div><strong>{title}</strong><span>{text}</span></div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Experiences() {
  return (
    <section className="section experiences-section" id="experiencias">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" /> Escoge tu momento</p>
            <h2>Experiencias para <span>salir de la rutina.</span></h2>
          </div>
          <p className="section-intro">No necesitas ser experto. Solo traer ganas de aprender, sentir el agua y vivir el mar de una forma diferente.</p>
        </div>

        <div className="package-grid">
          {packages.map((packageData, index) => <PackageCard key={packageData.id} packageData={packageData} featured={index === 3} />)}
        </div>
      </div>
    </section>
  );
}

function PackageCard({ packageData, featured }: { packageData: PackageData; featured?: boolean }) {
  return (
    <article className={`package-card ${featured ? 'package-card-featured' : ''}`}>
      <a className="package-image-link" href={`#paquete/${packageData.id}`} aria-label={`Ver detalles de ${packageData.name}`}>
        <img src={publicAsset(packageData.image)} alt={packageData.name} style={{ objectPosition: packageData.imagePosition }} />
        <span className={`package-tag ${packageData.accent}`}>{packageData.eyebrow}</span>
        <span className="card-arrow"><ArrowUpRight size={19} /></span>
      </a>
      <div className="package-body">
        <div className="package-meta"><span><Clock3 size={15} /> {packageData.duration}</span><span><Wind size={15} /> {packageData.level}</span></div>
        <h3>{packageData.name}</h3>
        <p>{packageData.shortDescription}</p>
        <div className="package-footer"><div><small>Desde</small><strong>{packageData.price.replace('Desde ', '')}</strong></div><a className="small-link" href={`#paquete/${packageData.id}`}>Ver detalles <ArrowRight size={16} /></a></div>
      </div>
    </article>
  );
}

function CerroAzul() {
  return (
    <section className="section cerro-section" id="cerro-azul">
      <div className="container cerro-layout">
        <div className="cerro-photo-wrap">
          <img src={coastalImage} alt="Muelle y costa peruana junto al océano" className="cerro-photo" />
          <div className="photo-label"><MapPin size={16} /><span>Cerro Azul<br /><small>Cañete, Lima</small></span></div>
          <div className="photo-stamp"><Sun size={21} /><span>Sal<br />y sol</span></div>
        </div>
        <div className="cerro-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> Más que una actividad</p>
          <h2>El encanto de <span>Cerro Azul.</span></h2>
          <p className="cerro-lead">Aquí el mar tiene otra energía. Entre el muelle, el faro y la playa, cada visita se convierte en una historia que quieres volver a contar.</p>
          <div className="landmark-list">
            <div className="landmark-item"><span><Waves size={19} /></span><div><strong>La playa</strong><p>Agua, arena y horizonte abierto para desconectar.</p></div></div>
            <div className="landmark-item"><span><Navigation size={19} /></span><div><strong>El muelle</strong><p>El punto perfecto para mirar cómo cambia la luz.</p></div></div>
            <div className="landmark-item"><span><TentTree size={19} /></span><div><strong>El faro</strong><p>Un símbolo del distrito y una postal imperdible.</p></div></div>
          </div>
          <a className="text-link navy-link" href={whatsappLink()} target="_blank" rel="noreferrer">Planifica tu visita <ArrowRight size={18} /></a>
        </div>
      </div>
    </section>
  );
}

function ReservationCta() {
  return (
    <section className="reservation-section">
      <div className="container reservation-card">
        <div className="reservation-sun" aria-hidden="true"><Sun size={30} /></div>
        <div><p className="eyebrow light"><span className="eyebrow-dot" /> Tu próxima historia empieza aquí</p><h2>¿Listo para tocar el agua?</h2><p>Cuéntanos qué experiencia te gustaría vivir y te ayudamos a elegir el mejor momento.</p></div>
        <a className="button button-yellow" href={whatsappLink()} target="_blank" rel="noreferrer">Reservar por WhatsApp <MessageCircle size={18} /></a>
      </div>
    </section>
  );
}

function PackageDetail({ packageData }: { packageData: PackageData }) {
  return (
    <main className="detail-page">
      <div className="container detail-back-wrap"><a href="#experiencias" className="back-link"><ArrowLeft size={17} /> Volver a experiencias</a></div>
      <section className="container detail-hero">
        <div className="detail-image-wrap"><img src={publicAsset(packageData.image)} alt={packageData.name} style={{ objectPosition: packageData.imagePosition }} /><span className={`package-tag ${packageData.accent}`}>{packageData.eyebrow}</span></div>
        <div className="detail-summary"><p className="eyebrow"><span className="eyebrow-dot" /> Ocean Adventure · Cerro Azul</p><h1>{packageData.name}</h1><p className="detail-description">{packageData.description}</p><div className="detail-facts"><span><Clock3 size={18} /><strong>Duración</strong>{packageData.duration}</span><span><Wind size={18} /><strong>Nivel</strong>{packageData.level}</span></div><div className="detail-price"><div><small>{packageData.priceNote}</small><strong>{packageData.price}</strong></div><a className="button button-navy" href={whatsappLink(packageData.name)} target="_blank" rel="noreferrer">Reservar <MessageCircle size={18} /></a></div></div>
      </section>
      <section className="container detail-content">
        <div className="detail-panel"><p className="eyebrow"><span className="eyebrow-dot" /> La experiencia</p><h2>Todo listo para <span>disfrutar.</span></h2><div className="detail-columns"><div><h3>Incluye</h3><ul>{packageData.includes.map((item) => <li key={item}><Check size={17} /> {item}</li>)}</ul></div><div><h3>Te recomendamos llevar</h3><ul>{packageData.bring.map((item) => <li key={item}><Check size={17} /> {item}</li>)}</ul></div></div></div>
        <aside className="detail-note"><Sparkles size={23} /><strong>Antes de reservar</strong><p>{packageData.note}</p><a href={whatsappLink(packageData.name)} target="_blank" rel="noreferrer">Consultar disponibilidad <ArrowRight size={16} /></a></aside>
      </section>
      <section className="detail-bottom-cta"><div className="container"><h2>El mar te está esperando.</h2><p>Reserva tu experiencia y déjanos preparar el resto.</p><a className="button button-yellow" href={whatsappLink(packageData.name)} target="_blank" rel="noreferrer">Quiero reservar <MessageCircle size={18} /></a></div></section>
    </main>
  );
}

function Footer() {
  return (
    <footer className="site-footer" id="contacto">
      <div className="container footer-top"><div className="footer-brand"><a className="brand footer-brand-link" href="#inicio"><span className="brand-logo-image"><img src={logoImage} alt="" /></span><span className="brand-copy"><strong>OCEAN</strong><em>ADVENTURE</em></span></a><p>Vive el mar en su máxima expresión.</p><span className="footer-location"><MapPin size={15} /> Cerro Azul · Cañete</span></div><div className="footer-links"><div><h3>Explora</h3><a href="#experiencias">Experiencias</a><a href="#cerro-azul">Conoce Cerro Azul</a><a href="#contacto">Contacto</a></div><div><h3>Conecta</h3><a href={instagramUrl} target="_blank" rel="noreferrer"><Instagram size={16} /> Instagram</a><a href={tiktokUrl} target="_blank" rel="noreferrer"><Youtube size={16} /> TikTok</a><a href={`mailto:${emailAddress}`}><Mail size={16} /> Email</a></div></div><div className="footer-contact"><span>¿Tienes una pregunta?</span><a href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Escríbenos</a></div></div>
      <div className="container footer-bottom"><span>© 2026 Ocean Adventure</span><span>Diseñado para vivir más afuera <Waves size={15} /></span></div>
    </footer>
  );
}

function ArrowUpRight({ size }: { size: number }) {
  return <ArrowRight size={size} className="arrow-up-right" />;
}

export default App;
