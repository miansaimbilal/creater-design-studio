import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, Mail, MapPin, Menu, Phone, Sparkles, X } from 'lucide-react';
const heroImage = '/images/studio-light.jpeg';
const salonImage = '/images/studio-interior.jpeg';
const styleImage = '/images/soft-movement.jpeg';
const braidImage = '/images/occasion-texture.jpeg';
const portraitImage = '/images/considered-look.jpeg';

const reviews = [
  { name: 'Paulina Sopińska', text: 'Pani Ala świetnie poradziła sobie z moimi chłopakami (2 i 3 lata). Super podejście do dzieci, bardzo cierpliwa. Pomimo rozbrykanych klientów, zawsze wychodzi super fryzura.', rating: 5 },
  { name: 'Wojciech Skrok', text: 'Świetny salon fryzjerski, zatrudniający młodych specjalistów. Strzyżenie w naprawdę przystępnej cenie. Męskie to 40 zł Szczególnie polecam Pana Kamila i Panią Izę.', rating: 5 },
  { name: 'Mateusz lewicki', text: 'Jestem zachwycony z mojej nowej fryzury! Wszystkie dziewczyny przesympatyczne i uśmiechnięte za co ogromny plus. Przyjemny wystrój, czysto i bardzo miła atmosfera!', rating: 5 },
];

const services = [
  ['01', 'Haircuts & styling', 'Kształt, który pracuje razem z Tobą.'],
  ['02', 'Hair care', 'Rytuały, które przywracają włosom ich najlepszy ruch.'],
  ['03', 'Hair coloring', 'Kolor z głębią, światłem i osobistym charakterem.'],
  ['04', 'Beauty services', 'Dopracowane detale, które domykają cały look.'],
  ['05', "Men's grooming", 'Precyzyjne cięcia i swobodna, współczesna forma.'],
  ['06', "Kids' styling", 'Cierpliwie, lekko i z dobrym doświadczeniem od pierwszej wizyty.'],
];

const gallery = [
  { image: styleImage, title: 'Soft movement', category: 'Hair styling' },
  { image: salonImage, title: 'The studio', category: 'Our space' },
  { image: braidImage, title: 'Occasion texture', category: 'Hair styling' },
  { image: portraitImage, title: 'A considered look', category: 'Colour & finish' },
  { image: heroImage, title: 'Light, shape, polish', category: 'Our space' },
];

function Stars({ count = 5, light = false }) {
  return <span className={light ? 'stars stars-light' : 'stars'} aria-label={`${count} out of 5 stars`}>{Array.from({ length: 5 }, (_, i) => <span key={i} style={{ opacity: i < count ? 1 : .25 }}>★</span>)}</span>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [toast, setToast] = useState(false);

  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.target.classList.contains('reveal-once')) {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
        return;
      }

      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    }), { threshold: .12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = lightbox ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightbox]);

  useEffect(() => {
    if (!toast) return undefined;

    const timeout = window.setTimeout(() => setToast(false), 3000);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const review = useMemo(() => reviews[reviewIndex], [reviewIndex]);
  const closeMenu = () => setMenuOpen(false);
  const showBooking = () => {
    setToast(true);
    window.location.href = 'mailto:?subject=Appointment%20enquiry%20%E2%80%94%20Creator%20Design%20Studio&body=Dzie%C5%84%20dobry%2C%0A%0AChcia%C5%82abym%2Fchcia%C5%82bym%20zapyta%C4%87%20o%20dost%C4%99pny%20termin%20wizyty.%0A%0AUs%C5%82uga%3A%0APreferowany%20termin%3A%0A%0APozdrawiam%2C';
  };
  const nextReview = () => setReviewIndex((index) => (index + 1) % reviews.length);
  const prevReview = () => setReviewIndex((index) => (index - 1 + reviews.length) % reviews.length);
  const nextPhoto = () => setLightbox((current) => gallery[(gallery.findIndex((item) => item === current) + 1) % gallery.length]);
  const prevPhoto = () => setLightbox((current) => gallery[(gallery.findIndex((item) => item === current) - 1 + gallery.length) % gallery.length]);

  return (
    <div className="grain min-h-screen overflow-hidden bg-[var(--ivory)] text-[var(--ink)]">
      <header id="home" className="relative min-h-[760px] bg-[var(--navy)] text-[var(--ivory)]">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Sunlit interior of Creator Design Studio" className="h-full w-full object-cover opacity-[.34]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--navy)] via-[rgba(32,43,61,.82)] to-[rgba(32,43,61,.2)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)] via-transparent to-[rgba(32,43,61,.28)]" />
        </div>
        <nav className="relative z-10 mx-auto flex max-w-[1240px] items-center justify-between px-[1.35rem] py-7 md:py-9" aria-label="Main navigation">
          <a href="#home" onClick={closeMenu} className="serif text-[1.3rem] leading-none tracking-[-.02em]" data-testid="link-home">Creator <i className="text-[var(--champagne)]">Design</i> Studio</a>
          <div className="hidden items-center gap-8 lg:flex">
            {['about', 'services', 'gallery', 'reviews', 'contact'].map((item) => <a key={item} href={`#${item}`} className="nav-link eyebrow" data-testid={`link-nav-${item}`}>{item}</a>)}
          </div>
          <div className="hidden items-center gap-5 md:flex">
            <a href="tel:+48223016646" className="text-sm text-[rgba(245,240,231,.74)] hover:text-[var(--ivory)]" data-testid="link-header-phone">+48 223 016 646</a>
            <button onClick={showBooking} className="eyebrow border border-[var(--champagne)] px-5 py-3 text-[var(--ivory)] transition hover:bg-[var(--champagne)] hover:text-[var(--navy)]" data-testid="button-header-appointment">Book a visit</button>
          </div>
          <button className="rounded-full p-2 lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} data-testid="button-mobile-menu">{menuOpen ? <X size={24} /> : <Menu size={24} />}</button>
        </nav>
        {menuOpen && <div className="absolute left-4 right-4 top-[82px] z-20 border border-[rgba(201,169,106,.45)] bg-[var(--navy)] p-6 shadow-2xl lg:hidden">
          <div className="flex flex-col gap-5">{['about', 'services', 'gallery', 'reviews', 'contact'].map((item) => <a key={item} href={`#${item}`} onClick={closeMenu} className="eyebrow text-[var(--ivory)]" data-testid={`link-mobile-${item}`}>{item}</a>)}</div>
          <button onClick={() => { closeMenu(); showBooking(); }} className="mt-6 flex w-full items-center justify-center gap-2 border border-[var(--champagne)] py-3 eyebrow" data-testid="button-mobile-appointment">Book a visit <ArrowUpRight size={15} /></button>
        </div>}
        <div className="relative z-10 mx-auto flex max-w-[1240px] min-h-[650px] items-end px-[1.35rem] pb-20 md:pb-28">
          <div className="max-w-[720px]">
            <div className="eyebrow mb-7 text-[var(--champagne)] reveal reveal-once"><span className="gold-line" />Warsaw · Personal beauty studio</div>
            <h1 className="serif max-w-[750px] text-[clamp(3.5rem,8vw,7.6rem)] leading-[.91] tracking-[-.06em] reveal reveal-once delay-1">Your look,<br /><i className="text-[var(--rose)]">considered.</i></h1>
            <p className="mt-8 max-w-[480px] text-[1.05rem] leading-8 text-[rgba(245,240,231,.72)] reveal reveal-once delay-2">Hair, beauty and grooming for people who know that the smallest details change everything.</p>
            <div className="mt-9 flex flex-wrap items-center gap-5 reveal reveal-once delay-3">
              <button onClick={showBooking} className="group flex items-center gap-4 bg-[var(--champagne)] px-6 py-4 text-sm font-bold text-[var(--navy)] transition hover:bg-[var(--ivory)]" data-testid="button-hero-appointment">Make an appointment <ArrowUpRight size={17} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" /></button>
              <a href="#services" className="flex items-center gap-2 text-sm text-[var(--ivory)] transition hover:text-[var(--champagne)]" data-testid="link-hero-services">Explore services <ArrowDown size={16} /></a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-9 right-[1.35rem] hidden items-center gap-3 text-[.63rem] uppercase tracking-[.2em] text-[rgba(245,240,231,.6)] md:flex"><span className="h-10 w-px bg-[var(--champagne)]" />Scroll to discover</div>
      </header>

      <main>
        <section id="about" className="section-pad bg-[var(--ivory)]">
          <div className="mx-auto grid max-w-[1240px] gap-16 lg:grid-cols-[.88fr_1.12fr] lg:items-center">
            <div className="reveal">
              <p className="eyebrow text-[var(--champagne)]"><span className="gold-line" />The studio</p>
              <h2 className="serif mt-7 text-[clamp(2.8rem,5vw,5.2rem)] leading-[.98] tracking-[-.05em]">A little more<br /><i>you.</i></h2>
              <div className="mt-8 space-y-5 text-[1rem] leading-8 text-[var(--muted-foreground)]">
                <p>Creator Design Studio is a contemporary salon in Warsaw for thoughtful transformations, everyday polish and the quiet confidence that follows a great appointment.</p>
                <p>We bring a fashion-aware eye to the chair, without ever losing sight of the person sitting in it. Tell us what you want to feel like. We will take care of the rest.</p>
              </div>
              <div className="mt-10 flex items-center gap-4 text-sm font-semibold"><span className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--champagne)]"><Sparkles size={17} strokeWidth={1.5} /></span>Personal, precise, never overdone.</div>
            </div>
            <div className="relative reveal delay-1">
              <div className="photo aspect-[1.1] bg-[var(--marble)]"><img src={salonImage} alt="Marble and navy interior of Creator Design Studio" /></div>
              <div className="absolute -bottom-8 -left-5 hidden bg-[var(--champagne)] px-8 py-7 md:block"><p className="serif text-4xl">4.6</p><p className="mt-1 text-[.62rem] font-bold uppercase tracking-[.17em]">from 135 reviews</p></div>
              <div className="absolute -right-3 -top-6 h-24 w-24 rounded-full border border-[var(--champagne)] md:-right-7 md:-top-7" />
            </div>
          </div>
        </section>

        <section id="services" className="section-pad bg-[var(--marble)]">
          <div className="mx-auto max-w-[1240px]">
            <div className="mb-16 flex flex-col justify-between gap-7 md:flex-row md:items-end reveal">
              <div><p className="eyebrow text-[var(--champagne)]"><span className="gold-line" />What we do</p><h2 className="serif mt-6 max-w-[590px] text-[clamp(2.8rem,5vw,5.2rem)] leading-[.95] tracking-[-.05em]">Good hair is<br /><i>good energy.</i></h2></div>
              <p className="max-w-[290px] text-sm leading-7 text-[var(--muted-foreground)]">A considered menu of services, shaped around your features, your routine and the occasion ahead.</p>
            </div>
            <div className="border-t border-[rgba(32,43,61,.22)]">
              {services.map(([number, title, description], index) => <div key={title} className={`service-row reveal delay-${index % 3 + 1} grid gap-3 border-b border-[rgba(32,43,61,.22)] py-6 md:grid-cols-[80px_1fr_1fr_auto] md:items-center`} data-testid={`service-row-${index}`}>
                <span className="font-mono text-xs text-[var(--champagne)]">{number}</span><h3 className="serif text-2xl md:text-3xl">{title}</h3><p className="text-sm leading-6 text-[var(--muted-foreground)]">{description}</p><button onClick={showBooking} className="mt-1 flex items-center gap-2 justify-self-start text-[.65rem] font-bold uppercase tracking-[.16em] hover:text-[var(--champagne)] md:mt-0 md:justify-self-end" data-testid={`button-service-${index}`}>Enquire <ArrowUpRight size={15} /></button>
              </div>)}
            </div>
          </div>
        </section>

        <section id="gallery" className="section-pad bg-[var(--ivory)]">
          <div className="mx-auto max-w-[1240px]">
            <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end reveal"><div><p className="eyebrow text-[var(--champagne)]"><span className="gold-line" />In the chair</p><h2 className="serif mt-6 text-[clamp(2.8rem,5vw,5.2rem)] leading-[.95] tracking-[-.05em]">The work<br /><i>speaks softly.</i></h2></div><p className="max-w-[260px] text-sm leading-7 text-[var(--muted-foreground)]">A glimpse at the atmosphere and details waiting inside the studio.</p></div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-5">
              {gallery.map((item, index) => <button key={item.title} onClick={() => setLightbox(item)} className={`gallery-item photo relative text-left reveal delay-${index % 3 + 1} ${index === 0 ? 'col-span-2 aspect-[1.55] md:col-span-5 md:row-span-2 md:aspect-auto' : index === 1 ? 'col-span-1 aspect-square md:col-span-4' : index === 2 ? 'col-span-1 aspect-square md:col-span-3' : index === 3 ? 'col-span-1 aspect-square md:col-span-4' : 'col-span-1 aspect-square md:col-span-3'}`} aria-label={`View ${item.title} in gallery`} data-testid={`button-gallery-${index}`}><img src={item.image} alt={`${item.title} — ${item.category}`} /><span className="gallery-overlay absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[rgba(32,43,61,.8)] to-transparent p-5 text-[var(--ivory)]"><span className="eyebrow text-[var(--champagne)]">{item.category}</span><span className="serif mt-1 text-xl">{item.title}</span></span></button>)}
            </div>
          </div>
        </section>

        <section id="reviews" className="relative overflow-hidden bg-[var(--navy)] text-[var(--ivory)]">
          <div className="absolute -right-24 -top-28 h-80 w-80 rounded-full border border-[rgba(201,169,106,.35)]" /><div className="absolute -right-8 -top-12 h-48 w-48 rounded-full border border-[rgba(201,169,106,.18)]" />
          <div className="section-pad relative mx-auto grid max-w-[1240px] gap-14 lg:grid-cols-[.75fr_1.25fr] lg:items-center">
            <div className="reveal"><p className="eyebrow text-[var(--champagne)]"><span className="gold-line" />A word from our clients</p><p className="serif mt-8 text-[clamp(5rem,10vw,9rem)] leading-[.8] tracking-[-.08em]">4.6</p><div className="mt-7 flex items-center gap-4"><Stars light /><span className="text-sm text-[rgba(245,240,231,.6)]">/ 5 from 135 Reviews</span></div></div>
            <div className="reveal delay-1">
              <div className="min-h-[330px] border-t border-[rgba(201,169,106,.45)] pt-9">
                <div className="serif text-6xl leading-none text-[var(--champagne)]">“</div><blockquote className="serif mt-2 max-w-[700px] text-[clamp(1.6rem,3vw,2.55rem)] leading-[1.18]" data-testid={`text-review-${reviewIndex}`}>{review.text}</blockquote>
                <div className="mt-10 flex flex-wrap items-center justify-between gap-5"><div><p className="font-semibold" data-testid={`text-reviewer-${reviewIndex}`}>{review.name}</p><p className="mt-1 text-xs uppercase tracking-[.16em] text-[rgba(245,240,231,.52)]">Verified client</p></div><Stars light /></div>
              </div>
              <div className="flex items-center justify-between border-t border-[rgba(201,169,106,.45)] pt-5"><div className="flex gap-2">{reviews.map((item, index) => <button key={item.name} onClick={() => setReviewIndex(index)} className={`h-1 transition-all ${index === reviewIndex ? 'w-9 bg-[var(--champagne)]' : 'w-4 bg-[rgba(245,240,231,.35)]'}`} aria-label={`Show review ${index + 1}`} data-testid={`button-review-dot-${index}`} />)}</div><div className="flex gap-2"><button onClick={prevReview} className="rounded-full border border-[rgba(245,240,231,.35)] p-3 transition hover:border-[var(--champagne)] hover:text-[var(--champagne)]" aria-label="Previous review" data-testid="button-review-previous"><ArrowLeft size={17} /></button><button onClick={nextReview} className="rounded-full border border-[rgba(245,240,231,.35)] p-3 transition hover:border-[var(--champagne)] hover:text-[var(--champagne)]" aria-label="Next review" data-testid="button-review-next"><ArrowRight size={17} /></button></div></div>
            </div>
          </div>
        </section>

        <section id="contact" className="section-pad bg-[var(--ivory)]">
          <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[1fr_1.15fr]">
            <div className="reveal"><p className="eyebrow text-[var(--champagne)]"><span className="gold-line" />Come by</p><h2 className="serif mt-6 text-[clamp(2.8rem,5vw,5.2rem)] leading-[.95] tracking-[-.05em]">Let's make<br /><i>something good.</i></h2><p className="mt-8 max-w-[420px] leading-7 text-[var(--muted-foreground)]">Appointments are arranged personally by email or phone. Tell us a little about what you have in mind and we will find the right moment for you.</p><div className="mt-9 flex flex-wrap gap-3"><button onClick={showBooking} className="flex items-center gap-3 bg-[var(--navy)] px-6 py-4 text-sm font-bold text-[var(--ivory)] transition hover:bg-[var(--champagne)] hover:text-[var(--navy)]" data-testid="button-contact-appointment"><Mail size={17} /> Start an enquiry</button><a href="tel:+48223016646" className="flex items-center gap-3 border border-[var(--navy)] px-5 py-4 text-sm font-bold transition hover:bg-[var(--navy)] hover:text-[var(--ivory)]" data-testid="link-contact-phone"><Phone size={16} /> Call us</a></div></div>
            <div className="relative min-h-[380px] overflow-hidden bg-[var(--marble)] reveal delay-1">
              <img src={heroImage} alt="Creator Design Studio salon interior" className="absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-multiply" /><div className="absolute inset-0 bg-[rgba(245,240,231,.64)]" />
              <div className="relative flex h-full flex-col justify-between p-8 md:p-12"><div className="flex items-start justify-between"><div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--champagne)]"><MapPin size={19} /></div><a href="https://www.google.com/maps/search/?api=1&query=Genera%C5%82a%20Tadeusza%20Bora-Komorowskiego%2056C%2C%2003-982%20Warszawa" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.14em] hover:text-[var(--champagne)]" data-testid="link-open-map">Open in maps <ArrowUpRight size={14} /></a></div><div><p className="eyebrow text-[var(--champagne)]">Find the studio</p><address className="serif mt-5 max-w-[470px] text-[clamp(1.8rem,3.4vw,3.1rem)] not-italic leading-[1.1]">Generała Tadeusza Bora-Komorowskiego 56C<br />03-982 Warszawa<br />Poland</address><a href="tel:+48223016646" className="mt-7 inline-flex items-center gap-3 text-sm font-bold hover:text-[var(--champagne)]" data-testid="link-location-phone"><Phone size={15} /> +48 223 016 646</a></div></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[var(--navy)] px-[1.35rem] py-10 text-[var(--ivory)]">
        <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-8 border-b border-[rgba(245,240,231,.2)] pb-8 md:flex-row md:items-end"><div><a href="#home" className="serif text-2xl" data-testid="link-footer-home">Creator <i className="text-[var(--champagne)]">Design</i> Studio</a><p className="mt-3 text-sm text-[rgba(245,240,231,.58)]">Hair, beauty & grooming · Warsaw</p></div><div className="flex flex-wrap gap-5 text-xs uppercase tracking-[.14em] text-[rgba(245,240,231,.65)]"><a href="#about" className="hover:text-[var(--champagne)]" data-testid="link-footer-about">About</a><a href="#services" className="hover:text-[var(--champagne)]" data-testid="link-footer-services">Services</a><a href="#gallery" className="hover:text-[var(--champagne)]" data-testid="link-footer-gallery">Gallery</a><a href="#contact" className="hover:text-[var(--champagne)]" data-testid="link-footer-contact">Contact</a></div></div>
        <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-2 pt-6 text-[.65rem] uppercase tracking-[.14em] text-[rgba(245,240,231,.4)] md:flex-row"><span>© 2026 Creator Design Studio</span><span>Made for your next chapter</span></div>
      </footer>

      {lightbox && <div className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[rgba(20,27,39,.94)] p-4 md:p-10" role="dialog" aria-modal="true" aria-label="Gallery image viewer" onClick={(event) => event.target === event.currentTarget && setLightbox(null)}>
        <button onClick={() => setLightbox(null)} className="absolute right-5 top-5 rounded-full border border-[rgba(245,240,231,.45)] p-3 text-[var(--ivory)] hover:border-[var(--champagne)] hover:text-[var(--champagne)]" aria-label="Close gallery" data-testid="button-lightbox-close"><X size={20} /></button>
        <button onClick={prevPhoto} className="absolute left-4 rounded-full border border-[rgba(245,240,231,.45)] p-3 text-[var(--ivory)] hover:border-[var(--champagne)] hover:text-[var(--champagne)] md:left-8" aria-label="Previous gallery image" data-testid="button-lightbox-previous"><ArrowLeft size={20} /></button>
        <figure className="max-h-full max-w-5xl"><img src={lightbox.image} alt={lightbox.title} className="max-h-[78vh] max-w-full object-contain" /><figcaption className="mt-4 flex items-center justify-between text-sm text-[var(--ivory)]"><span className="serif text-2xl">{lightbox.title}</span><span className="eyebrow text-[var(--champagne)]">{lightbox.category}</span></figcaption></figure>
        <button onClick={nextPhoto} className="absolute right-4 rounded-full border border-[rgba(245,240,231,.45)] p-3 text-[var(--ivory)] hover:border-[var(--champagne)] hover:text-[var(--champagne)] md:right-8" aria-label="Next gallery image" data-testid="button-lightbox-next"><ArrowRight size={20} /></button>
      </div>}
      {toast && <div className="fixed bottom-4 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-start gap-3 bg-[var(--navy)] px-4 py-3 text-sm text-[var(--ivory)] shadow-2xl sm:bottom-5 sm:items-center sm:px-5" role="status" data-testid="status-booking"><Check size={16} className="mt-0.5 shrink-0 text-[var(--champagne)] sm:mt-0" /><span className="min-w-0 flex-1 leading-5">Your email app is opening — add the studio email</span><button onClick={() => setToast(false)} className="shrink-0 text-[var(--champagne)]" aria-label="Dismiss notification"><X size={15} /></button></div>}
    </div>
  );
}

export default App;
