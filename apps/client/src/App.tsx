import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Camera,
  MapPin,
  Menu,
  MessageCircle,
  MoveUpRight,
  Scissors,
  Sparkles,
  UserRound,
  X,
  ZoomIn,
} from "lucide-react";
import { IMAGES } from "@/assets/images";

type BookingStep = 1 | 2 | 3 | 4 | 5;

const services = [
  { id: "corte", number: "01", name: "Corte Vancouver", description: "Consulta de estilo, corte a tijera o máquina y acabado con detalle.", duration: "45 min", note: "Precio referencial · confirmar al reservar" },
  { id: "fade", number: "02", name: "Fade + barba", description: "Degradado limpio, perfilado de barba y acabado para salir listo.", duration: "60 min", note: "Precio referencial · confirmar al reservar" },
  { id: "barba", number: "03", name: "Ritual de barba", description: "Toalla caliente, definición de contornos y cuidado de la piel.", duration: "35 min", note: "Precio referencial · confirmar al reservar" },
  { id: "perfilado", number: "04", name: "Perfilado express", description: "Un refresh rápido para mantener forma, nuca y patillas.", duration: "20 min", note: "Precio referencial · confirmar al reservar" },
] as const;

const barbers = ["Cualquier barbero", "Barbero 01", "Barbero 02"];
const dates = ["Hoy", "Mañana", "Sábado 16 ago", "Domingo 17 ago"];
const times = ["10:00 AM", "11:30 AM", "1:00 PM", "3:30 PM", "5:00 PM", "6:30 PM"];
const gallery = [
  { src: IMAGES.HOME_DOT_HERO, alt: "Entrada de Vancouver Barbershop", label: "La entrada" },
  { src: IMAGES.HOME_DOT_INTERIOR, alt: "Interior de Vancouver Barbershop", label: "El espacio" },
  { src: IMAGES.HOME_DOT_LOGO, alt: "Logo de Vancouver Barbershop", label: "La identidad" },
] as const;

function SectionLabel({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`section-label${light ? " section-label-light" : ""}`}><span />{children}</p>;
}

function PrimaryButton({ children, onClick, type = "button", className = "" }: { children: ReactNode; onClick?: () => void; type?: "button" | "submit"; className?: string }) {
  return <button type={type} className={`primary-button ${className}`} onClick={onClick}>{children}<ArrowUpRight size={17} strokeWidth={1.8} /></button>;
}

function AppHeader({ onBook }: { onBook: () => void }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="site-header"><div className="nav-shell">
    <a className="brand-lockup" href="#inicio" onClick={close} aria-label="Vancouver Barbershop, inicio"><span className="brand-avatar"><img src={IMAGES.HOME_DOT_LOGO} alt="" /></span><span><strong>VANCOUVER</strong><small>BARBERSHOP · BOGOTÁ</small></span></a>
    <button className="mobile-menu" aria-label={open ? "Cerrar menú" : "Abrir menú"} onClick={() => setOpen(!open)}>{open ? <X size={21} /> : <Menu size={21} />}</button>
    <nav className={`site-nav${open ? " site-nav-open" : ""}`}><a href="#servicios" onClick={close}>Servicios</a><a href="#galeria" onClick={close}>Galería</a><a href="#nosotros" onClick={close}>Nosotros</a><a href="#contacto" onClick={close}>Contacto</a><button className="nav-book" onClick={() => { close(); onBook(); }}>Reservar cita <ArrowUpRight size={15} /></button></nav>
  </div></header>;
}

function Hero({ onBook }: { onBook: () => void }) {
  return <section id="inicio" className="hero-section"><div className="hero-photo"><img src={IMAGES.HOME_DOT_HERO} alt="Entrada de Vancouver Barbershop en Bogotá" /><div className="hero-photo-shade" /></div><div className="hero-grid page-width"><div className="hero-copy"><SectionLabel light>Barbería · Bogotá, Colombia</SectionLabel><h1>Tu estilo<br /><em>habla primero.</em></h1><p>Un espacio para cortes precisos, barba bien definida y ese momento de pausa que se nota al salir.</p><div className="hero-actions"><PrimaryButton onClick={onBook}>Reservar cita</PrimaryButton><a className="outline-button" href="#servicios">Ver servicios <ArrowDownRight size={16} /></a></div><div className="hero-meta"><span className="meta-dot" /><span>Vancouver Barbershop / Est. 2025</span></div></div><div className="hero-side-note"><span className="side-index">01</span><div className="side-line" /><p>Una barbería con carácter. Acabados limpios, ambiente tranquilo, atención cercana.</p><a href="#nosotros">Conócenos <MoveUpRight size={15} /></a></div></div><div className="hero-bottom page-width"><span>Scroll para explorar</span><span className="hero-rule" /><span>05° 41′ N / 74° 05′ O</span></div></section>;
}

function IntroBand({ onBook }: { onBook: () => void }) {
  return <section className="intro-band"><div className="page-width intro-band-grid"><span className="intro-marker">VB / 001</span><p>Corte, barba y cuidado masculino en un espacio que se siente como la ciudad: <strong>directo, sobrio y con personalidad.</strong></p><button className="text-arrow" onClick={onBook}>Encuentra tu horario <ArrowUpRight size={17} /></button></div></section>;
}

function ServicesSection({ onBook }: { onBook: () => void }) {
  return <section id="servicios" className="services-section section-pad"><div className="page-width"><div className="section-heading"><div><SectionLabel>Lo que hacemos</SectionLabel><h2>Precisión en cada<br /><em>detalle.</em></h2></div><p>Elige tu servicio y déjanos el resto. Si tienes una idea en mente, también podemos construirla contigo.</p></div><div className="services-list">{services.map((service) => <button key={service.id} className="service-item" onClick={onBook}><span className="service-number">{service.number}</span><span className="service-main"><strong>{service.name}</strong><span>{service.description}</span></span><span className="service-detail"><small>{service.note}</small><b>{service.duration}</b></span><ChevronRight className="service-arrow" size={21} /></button>)}</div><div className="services-footer"><span><Scissors size={16} /> También atendemos estilos personalizados</span><button className="text-arrow" onClick={onBook}>Consultar disponibilidad <ArrowUpRight size={17} /></button></div></div></section>;
}

function GallerySection({ onOpen }: { onOpen: (index: number) => void }) {
  return <section id="galeria" className="gallery-section section-pad"><div className="page-width"><div className="gallery-heading"><div><SectionLabel>Dentro de Vancouver</SectionLabel><h2>El espacio también<br /><em>corta.</em></h2></div><p>Un interior pensado para bajar el ritmo, mirar el espejo y salir con otra energía.</p></div><div className="gallery-grid">{gallery.map((image, index) => <button key={image.src} className={`gallery-card gallery-card-${index + 1}`} onClick={() => onOpen(index)} aria-label={`Ampliar ${image.label}`}><img src={image.src} alt={image.alt} /><span className="gallery-overlay"><span>{image.label}</span><ZoomIn size={18} /></span></button>)}<div className="gallery-caption"><span>03 / 03</span><p>Texturas cálidas.<br />Líneas limpias.<br />Buena música.</p></div></div></div></section>;
}

function AboutSection() {
  return <section id="nosotros" className="about-section section-pad"><div className="page-width about-grid"><div className="about-stamp"><img src={IMAGES.HOME_DOT_LOGO} alt="Vancouver Barbershop" /><span>Bogotá / Colombia</span></div><div className="about-copy"><SectionLabel>Sobre Vancouver</SectionLabel><h2>Una pausa bien hecha<br /><em>se nota.</em></h2><p className="about-lead">Vancouver Barbershop es una barbería de barrio con estética cuidada y trato directo. Aquí vienes por un corte, pero te quedas por cómo se siente el lugar.</p><div className="about-notes"><div><span>01</span><strong>Atención cercana</strong><p>Hablamos de tu estilo antes de encender la máquina.</p></div><div><span>02</span><strong>Acabados limpios</strong><p>El detalle importa tanto como la forma.</p></div><div><span>03</span><strong>Sin afán</strong><p>Tu cita tiene tiempo para quedar bien.</p></div></div></div></div></section>;
}

function BackButton({ onClick }: { onClick: () => void }) {
  return <button type="button" className="back-button" onClick={onClick}><ChevronLeft size={15} /> Atrás</button>;
}

function BookingFlow({ onClose }: { onClose?: () => void }) {
  const [step, setStep] = useState<BookingStep>(1);
  const [service, setService] = useState<(typeof services)[number] | null>(null);
  const [barber, setBarber] = useState(""); const [date, setDate] = useState(""); const [time, setTime] = useState(""); const [name, setName] = useState(""); const [whatsapp, setWhatsapp] = useState("");
  const reset = () => { setStep(1); setService(null); setBarber(""); setDate(""); setTime(""); setName(""); setWhatsapp(""); };
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); if (name.trim() && whatsapp.trim()) setStep(5); };
  return <div className="booking-shell"><div className="booking-topline"><div><SectionLabel>Reserva tu momento</SectionLabel><h2>{step === 5 ? "Nos vemos en Vancouver." : "Cuatro pasos y listo."}</h2></div><div className="booking-progress" aria-label={`Paso ${step} de 5`}>{[1, 2, 3, 4, 5].map((number) => <span key={number} className={number <= step ? "active" : ""} />)}</div></div>
    {step === 1 && <div className="booking-step"><p className="booking-question">¿Qué te gustaría hacer?</p><div className="booking-options">{services.map((item) => <button key={item.id} className="booking-option" onClick={() => { setService(item); setStep(2); }}><span>{item.number}</span><strong>{item.name}</strong><small>{item.duration}</small><ChevronRight size={17} /></button>)}</div></div>}
    {step === 2 && <div className="booking-step"><p className="booking-question">¿Con quién te gustaría?</p><div className="booking-options compact">{barbers.map((item) => <button key={item} className="booking-option" onClick={() => { setBarber(item); setStep(3); }}><UserRound size={17} /><strong>{item}</strong><ChevronRight size={17} /></button>)}</div><BackButton onClick={() => setStep(1)} /></div>}
    {step === 3 && <div className="booking-step"><p className="booking-question">Elige fecha y hora</p><div className="booking-fields-grid"><label><span><CalendarDays size={15} /> Fecha</span><select value={date} onChange={(event) => setDate(event.target.value)}><option value="">Seleccionar fecha</option>{dates.map((item) => <option key={item}>{item}</option>)}</select></label><label><span><Clock3 size={15} /> Hora</span><select value={time} onChange={(event) => setTime(event.target.value)}><option value="">Seleccionar hora</option>{times.map((item) => <option key={item}>{item}</option>)}</select></label></div><div className="booking-step-actions"><BackButton onClick={() => setStep(2)} /><PrimaryButton onClick={() => date && time && setStep(4)}>Continuar</PrimaryButton></div></div>}
    {step === 4 && <form className="booking-step" onSubmit={handleSubmit}><p className="booking-question">¿Dónde te confirmamos?</p><div className="booking-fields-grid"><label><span>Nombre</span><input value={name} onChange={(event) => setName(event.target.value)} placeholder="Tu nombre" required /></label><label><span>WhatsApp</span><input value={whatsapp} onChange={(event) => setWhatsapp(event.target.value)} placeholder="Tu número" required /></label></div><div className="booking-summary"><span>{service?.name} · {barber}</span><strong>{date} · {time}</strong></div><div className="booking-step-actions"><BackButton onClick={() => setStep(3)} /><PrimaryButton type="submit">Confirmar reserva</PrimaryButton></div></form>}
    {step === 5 && <div className="booking-confirmation"><div className="confirmation-icon"><Check size={25} /></div><div><p className="booking-question">Reserva confirmada</p><h3>{name}, te esperamos.</h3><p>Guardamos tu solicitud para <strong>{service?.name}</strong> el <strong>{date}</strong> a las <strong>{time}</strong>. Te contactaremos por WhatsApp para confirmar disponibilidad.</p></div><div className="booking-confirm-actions"><button className="text-arrow" onClick={reset}>Hacer otra reserva <ArrowUpRight size={17} /></button>{onClose && <button className="outline-button dark" onClick={onClose}>Cerrar</button>}</div></div>}
  </div>;
}

function BookingSection({ onBook }: { onBook: () => void }) {
  return <section id="reservas" className="booking-section section-pad"><div className="page-width booking-grid"><div className="booking-aside"><SectionLabel>Reserva online</SectionLabel><h2>Tu próximo<br /><em>mejor corte.</em></h2><p>La reserva es una demostración de la experiencia. Elige tus preferencias y te mostramos cómo se vería el proceso real.</p><div className="booking-aside-detail"><Sparkles size={16} /><span>Atención personalizada<br /><small>Disponibilidad por confirmar</small></span></div><button className="text-arrow" onClick={onBook}>Volver arriba <ArrowUpRight size={17} /></button></div><BookingFlow /></div></section>;
}

function ContactSection({ onBook }: { onBook: () => void }) {
  return <section id="contacto" className="contact-section"><div className="page-width contact-grid"><div><SectionLabel light>Encuéntranos</SectionLabel><h2>Ven a vernos<br /><em>en Bogotá.</em></h2><p>Una barbería para volver. Escríbenos por Instagram o déjanos tus datos en la reserva.</p></div><div className="contact-links"><div className="contact-link"><MapPin size={18} /><span><small>Ubicación</small>Bogotá, Colombia</span></div><div className="contact-link"><Clock3 size={18} /><span><small>Horarios</small>Horario por confirmar</span></div><a className="contact-link" href="https://instagram.com/vancouverbarbershop" target="_blank" rel="noreferrer"><Camera size={18} /><span><small>Instagram</small>@vancouverbarbershop</span><ArrowUpRight size={16} /></a><div className="contact-link"><MessageCircle size={18} /><span><small>WhatsApp</small>Disponible para confirmar tu cita</span></div><PrimaryButton onClick={onBook}>Reservar cita</PrimaryButton></div></div></section>;
}

function Footer() {
  return <footer className="site-footer"><div className="page-width footer-grid"><div className="footer-brand"><img src={IMAGES.HOME_DOT_LOGO} alt="" /><span>VANCOUVER<br /><small>BARBERSHOP</small></span></div><p>Un corte bien hecho. Una ciudad que se siente cerca.</p><span className="footer-credit">© 2025 Vancouver Barbershop<br />Bogotá, Colombia</span></div></footer>;
}

function Lightbox({ index, onClose, onChange }: { index: number | null; onClose: () => void; onChange: (index: number) => void }) {
  useEffect(() => {
    if (index === null) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    document.addEventListener("keydown", closeOnEscape); document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", closeOnEscape); document.body.style.overflow = ""; };
  }, [index, onClose]);
  if (index === null) return null;
  const image = gallery[index];
  return <div className="lightbox" role="dialog" aria-modal="true" aria-label="Galería ampliada" onClick={onClose}><button className="lightbox-close" onClick={onClose} aria-label="Cerrar galería"><X size={22} /></button><button className="lightbox-nav lightbox-prev" onClick={(event) => { event.stopPropagation(); onChange((index + gallery.length - 1) % gallery.length); }} aria-label="Imagen anterior"><ChevronLeft /></button><figure onClick={(event) => event.stopPropagation()}><img src={image.src} alt={image.alt} /><figcaption>{image.label} · 0{index + 1} / 0{gallery.length}</figcaption></figure><button className="lightbox-nav lightbox-next" onClick={(event) => { event.stopPropagation(); onChange((index + 1) % gallery.length); }} aria-label="Imagen siguiente"><ChevronRight /></button></div>;
}

function VancouverHome() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver((entries) => { entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add("is-visible"); }); }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
  const openBooking = () => { setBookingOpen(true); window.setTimeout(() => document.getElementById("booking-modal")?.focus(), 40); };
  return <div className="vancouver-app"><AppHeader onBook={openBooking} /><main><Hero onBook={openBooking} /><IntroBand onBook={openBooking} /><div data-reveal><ServicesSection onBook={openBooking} /></div><div data-reveal><GallerySection onOpen={setLightboxIndex} /></div><div data-reveal><AboutSection /></div><div data-reveal><BookingSection onBook={() => window.scrollTo({ top: 0, behavior: "smooth" })} /></div><ContactSection onBook={openBooking} /></main><Footer /><button className="mobile-reserve-bar" onClick={openBooking}>Reservar cita <ArrowUpRight size={16} /></button><Lightbox index={lightboxIndex} onClose={() => setLightboxIndex(null)} onChange={setLightboxIndex} />{bookingOpen && <div className="booking-modal-backdrop" onClick={() => setBookingOpen(false)}><div id="booking-modal" className="booking-modal" tabIndex={-1} role="dialog" aria-modal="true" aria-label="Reservar cita" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setBookingOpen(false)} aria-label="Cerrar reserva"><X size={20} /></button><BookingFlow onClose={() => setBookingOpen(false)} /></div></div>}</div>;
}

export default function App() {
  return <BrowserRouter><Routes><Route path="*" element={<VancouverHome />} /></Routes></BrowserRouter>;
}
