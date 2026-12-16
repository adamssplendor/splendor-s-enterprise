import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDownRight,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  Crown,
  Heart,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Scissors,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import './style.css';

const phone = '+256790333606';
const whatsappNumber = '256790333606';

const pages = [
  ['home', 'Home'],
  ['about', 'About Us'],
  ['services', 'Services'],
  ['gallery', 'Gallery'],
  ['testimonials', 'Testimonials'],
  ['contact', 'Contact'],
] as const;

type Page = (typeof pages)[number][0];

const serviceItems = [
  {
    title: 'Hair styling',
    description: 'Fresh, polished looks for everyday moments and special occasions.',
    icon: <Sparkles />,
    detail: 'Tell us the look you have in mind and we’ll help you choose a style that suits you. From a simple refresh to a special occasion finish, every appointment starts with a conversation.',
  },
  {
    title: 'Braids & weaves',
    description: 'Beautiful protective styles, tailored to your personality.',
    icon: <Crown />,
    detail: 'Explore braids and weave styles with a stylist who will listen to what you want and help you settle on a comfortable, confident look.',
  },
  {
    title: 'Wash & treatment',
    description: 'Thoughtful care to leave your hair feeling clean and refreshed.',
    icon: <Heart />,
    detail: 'Give your hair a little care and attention with a wash and treatment appointment in a welcoming setting.',
  },
  {
    title: 'Hair cutting',
    description: 'Clean, confident cuts with care and attention to detail.',
    icon: <Scissors />,
    detail: 'Whether you have a specific cut in mind or want help choosing, we’ll talk through your preferences before getting started.',
  },
];

const galleryItems = [
  { title: 'A moment of care', category: 'THE SALON EXPERIENCE', image: 'photo-1521590832167-7bcbfaa6381f' },
  { title: 'Made for your style', category: 'HAIR & BEAUTY', image: 'photo-1560066984-138dadb4c035' },
  { title: 'Details that shine', category: 'THE FINISHING TOUCH', image: 'photo-1522335789203-aabd1fc54bc9' },
  { title: 'Feel like yourself', category: 'PERSONAL CARE', image: 'photo-1519699047748-de8e457a634e' },
  { title: 'Your next look', category: 'STYLE INSPIRATION', image: 'photo-1560869713-7d0a29430803' },
  { title: 'A warm welcome', category: 'IN BIDIBIDI', image: 'photo-1524250502761-1ac6f2e30d43' },
];

function PageLink({ to, children, className = '', ...props }: { to: Page; children: ReactNode; className?: string; 'aria-label'?: string }) {
  return <a className={className} href={`#${to}`} {...props}>{children}</a>;
}

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Splendor's Enterprise home">
      <div className="seal"><Sparkles size={22} /></div>
      <div><b>Splendor’s</b><small>ENTERPRISE</small></div>
    </a>
  );
}

function Header({ page }: { page: Page }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <>
    <div className="top">
      <a href={`tel:${phone}`}><Phone /> {phone}</a><i />
      <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer"><MessageCircle /> Chat on WhatsApp</a><i />
      <span><MapPin /> Bidibidi Refugee Settlement, Zone 2</span>
      <div className="social"><span>f</span><span>◎</span></div>
    </div>
    <header>
      <Brand />
      <nav className={menuOpen ? 'nav-open' : ''} aria-label="Main navigation">
        {pages.map(([key, label]) => <PageLink key={key} to={key} className={page === key ? 'active' : ''}>
          <span onClick={() => setMenuOpen(false)}>{label}</span>
        </PageLink>)}
      </nav>
      <PageLink to="contact" className="gold header-book"><CalendarDays /> Book Now</PageLink>
      <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  </>;
}

function Footer() {
  return <>
    <section className="footer-cta">
      <div><span className="eyebrow">READY FOR A LITTLE SPLENDOR?</span><h2>Let’s make time for you.</h2></div>
      <PageLink to="contact" className="gold"><CalendarDays /> Book your appointment</PageLink>
    </section>
    <footer>
      <Brand />
      <span>Professional beauty. Personal care. Bidibidi Refugee Settlement, Zone 2.</span>
      <a href={`tel:${phone}`}>{phone}</a>
      <span>© {new Date().getFullYear()} Splendor’s Enterprise</span>
    </footer>
  </>;
}

function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: ReactNode; description: string }) {
  return <section className="page-intro">
    <span className="eyebrow">{eyebrow}</span>
    <h1>{title}</h1>
    <p>{description}</p>
    <div className="intro-mark"><Sparkles /></div>
  </section>;
}

function HomePage() {
  return <>
    <section className="hero">
      <div className="glow" />
      <div className="copy">
        <span className="eyebrow">BEAUTY · CARE · CONFIDENCE</span>
        <h1>Feel beautiful.<br /><em>Be unforgettable.</em></h1>
        <p>Professional hair and beauty services, made for you. Quality care, beautiful styles, and a warm welcome in Bidibidi Refugee Settlement, Zone 2.</p>
        <div className="actions"><PageLink to="contact" className="gold"><CalendarDays /> Book an appointment</PageLink><PageLink to="services" className="outline">Explore services</PageLink></div>
        <div className="proof"><span><Check /> Skilled stylists</span><span><Check /> Care you can trust</span></div>
      </div>
      <div className="photo"><div className="portrait">SE</div><div className="float">Your beauty,<br /><strong>our priority.</strong> <Sparkles /></div></div>
      <div className="ticker"><span>✦ Hair styling</span><span>✦ Braids & weaves</span><span>✦ Hair treatment</span><span>✦ Hair cuts</span><span>✦ Beauty services</span></div>
    </section>
    <section className="why home-why">
      <div><span className="eyebrow">THE SPLENDOR’S DIFFERENCE</span><h2>Beauty with care<br /><em>in every detail.</em></h2></div>
      <p>We believe feeling good starts with feeling cared for. Enjoy professional, affordable haircare in a clean, welcoming space—while supporting local skills and opportunity.</p>
      <PageLink to="about" className="text-link">Get to know us <ArrowRight /></PageLink>
    </section>
    <ServicesPreview />
    <section className="home-discover">
      <div><span className="eyebrow">A LITTLE INSPIRATION</span><h2>Find the look that<br /><em>feels like you.</em></h2><p>Take a look at our style gallery, then tell us what you’d love for your next visit.</p><PageLink to="gallery" className="text-link">Visit the gallery <ArrowRight /></PageLink></div>
      <div className="discover-image" role="img" aria-label="Hair and beauty styling in a salon" />
    </section>
  </>;
}

function ServicesPreview() {
  return <section className="services">
    <div className="heading"><span className="eyebrow">OUR SERVICES</span><h2>Your style, your <em>splendor.</em></h2><p>Care and attention for the look you have in mind.</p></div>
    <div className="cards">{serviceItems.map(item => <article key={item.title}>
      <div className="icon">{item.icon}</div><h3>{item.title}</h3><p>{item.description}</p><PageLink to="services" className="card-link">Discover service <ArrowRight /></PageLink>
    </article>)}</div>
    <PageLink to="services" className="text-link centered-link">Explore all services <ArrowRight /></PageLink>
  </section>;
}

function AboutPage() {
  return <>
    <PageIntro eyebrow="A LITTLE ABOUT US" title={<>Beauty with care,<br /><em>in every detail.</em></>} description="A welcoming salon in Bidibidi Refugee Settlement, Zone 2, where personal care, thoughtful service, and your own sense of style come together." />
    <section className="about-story content-section">
      <div className="about-photo"><div className="about-photo-note"><Sparkles /><span>Care that feels personal</span></div></div>
      <div className="about-copy"><span className="eyebrow">WELCOME TO SPLENDOR’S</span><h2>Feel good in<br /><em>your own style.</em></h2>
        <p>At Splendor’s Enterprise, we believe feeling good starts with feeling cared for. We’re here to make professional hair and beauty services feel personal, approachable, and welcoming.</p>
        <p>Whether you’re visiting for a fresh cut, braids, a treatment, or a special style, we’ll take time to understand what you want and help you feel comfortable throughout your visit.</p>
        <PageLink to="services" className="text-link">See what we offer <ArrowRight /></PageLink>
      </div>
    </section>
    <section className="values-section"><div className="heading"><span className="eyebrow">WHAT MATTERS TO US</span><h2>Care you can <em>feel.</em></h2></div><div className="values-grid">
      <article><div className="icon"><Heart /></div><h3>Personal care</h3><p>Your preferences come first. We listen, talk through your ideas, and make the visit feel like yours.</p></article>
      <article><div className="icon"><ShieldCheck /></div><h3>A warm welcome</h3><p>We want every guest to feel at ease in a clean, friendly space from the moment they arrive.</p></article>
      <article><div className="icon"><Sparkles /></div><h3>Style with confidence</h3><p>Good hair is personal. We help you find a look that feels comfortable, beautiful, and true to you.</p></article>
    </div></section>
    <section className="about-location"><MapPin /><div><span className="eyebrow">COME SAY HELLO</span><h2>Find us in Bidibidi, Zone 2.</h2><p>We’d love to welcome you in and help plan your next visit.</p></div><PageLink to="contact" className="gold">Get in touch <ArrowRight /></PageLink></section>
  </>;
}

function ServicesPage() {
  return <>
    <PageIntro eyebrow="OUR SERVICES" title={<>A little care.<br /><em>A lot of you.</em></>} description="From a fresh cut to a protective style, find the care and look that feel right for you." />
    <section className="service-detail-list content-section">{serviceItems.map((item, index) => <article className="service-detail" key={item.title}>
      <div className="service-number">0{index + 1}</div><div className="service-detail-icon">{item.icon}</div><div className="service-detail-copy"><h2>{item.title}</h2><p>{item.detail}</p></div><PageLink to="contact" className="round-link" aria-label={`Ask about ${item.title}`}><ArrowDownRight /></PageLink>
    </article>)}</section>
    <section className="service-note"><Clock3 /><div><h2>Let’s plan your visit.</h2><p>Have a style in mind or not sure where to start? Get in touch and we’ll talk it through with you.</p></div><PageLink to="contact" className="gold">Ask about a service <ArrowRight /></PageLink></section>
  </>;
}

function GalleryPage() {
  return <>
    <PageIntro eyebrow="THE STYLE GALLERY" title={<>A little inspiration<br /><em>for your next look.</em></>} description="Browse a collection of hair and beauty moments, and save the styles you’d love to talk about at your next visit." />
    <section className="gallery-section content-section">
      <div className="gallery-heading"><span>STYLE NOTES · BIDIBIDI</span><span>01 — 06</span></div>
      <div className="gallery-grid">{galleryItems.map((item, index) => <article className={`gallery-card gallery-card-${index + 1}`} key={item.title}>
        <img src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=1100&q=85`} alt={item.title} loading="lazy" />
        <div className="gallery-overlay"><span>{item.category}</span><h2>{item.title}</h2><PageLink to="contact" aria-label={`Ask us about ${item.title}`}><ArrowDownRight /></PageLink></div>
      </article>)}</div>
      <p className="gallery-caption">Seen a style you love? <PageLink to="contact">Tell us about it <ArrowRight /></PageLink></p>
    </section>
  </>;
}

function TestimonialsPage() {
  return <>
    <PageIntro eyebrow="KIND WORDS & GOOD HAIR DAYS" title={<>Your experience<br /><em>means everything.</em></>} description="The best part of what we do is helping people feel cared for and confident in their own style." />
    <section className="testimonial-feature content-section">
      <div className="testimonial-mark"><MessageCircle /></div><span className="eyebrow">A NOTE FROM OUR TEAM</span>
      <h2>Thank you for choosing us.</h2>
      <p>Every visit and every conversation helps us make the salon experience more welcoming. We’re gathering feedback from our clients and would love to hear about your experience too.</p>
      <div className="testimonial-note"><Heart /> Every voice matters to us</div>
      <span className="testimonial-signoff">WITH GRATITUDE · SPLENDOR’S ENTERPRISE</span>
    </section>
    <section className="review-invite"><div><span className="eyebrow">VISITED US RECENTLY?</span><h2>We’d love to hear<br /><em>what you think.</em></h2><p>Send us a note about your visit, your style, or what we could do to make your next appointment even better.</p></div><a className="gold" href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hello Splendor’s Enterprise! I’d love to share feedback about my visit.')}`} target="_blank" rel="noreferrer"><MessageCircle /> Share your feedback</a></section>
  </>;
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = [
      `Hello Splendor’s Enterprise! My name is ${formData.get('name')}.`,
      `I’m interested in: ${formData.get('service')}.`,
      formData.get('date') ? `Preferred date: ${formData.get('date')}.` : '',
      formData.get('message') ? `A little more: ${formData.get('message')}` : '',
    ].filter(Boolean).join('\n');
    setSubmitted(true);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }
  return <>
    <PageIntro eyebrow="LET’S TALK" title={<>Your next good<br /><em>hair day starts here.</em></>} description="Ask a question, tell us what you have in mind, or get in touch to plan a visit." />
    <section className="contact-layout content-section">
      <div className="contact-details">
        <span className="eyebrow">WE’RE HERE FOR YOU</span><h2>Let’s make it<br /><em>personal.</em></h2>
        <p>Share a little about what you’re looking for and we’ll continue the conversation on WhatsApp.</p>
        <a className="contact-method" href={`tel:${phone}`}><span className="contact-icon"><Phone /></span><span><small>CALL US</small><strong>{phone}</strong></span><ChevronRight /></a>
        <a className="contact-method" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer"><span className="contact-icon"><MessageCircle /></span><span><small>WHATSAPP</small><strong>Chat with us</strong></span><ChevronRight /></a>
        <div className="contact-method location-method"><span className="contact-icon"><MapPin /></span><span><small>FIND US</small><strong>Bidibidi Refugee Settlement, Zone 2</strong></span></div>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <span className="eyebrow">PLAN YOUR VISIT</span><h2>How can we help?</h2>
        <label>Your name<input name="name" type="text" placeholder="Your name" required /></label>
        <label>Service you’re interested in<select name="service" defaultValue="" required><option value="" disabled>Select a service</option>{serviceItems.map(item => <option key={item.title}>{item.title}</option>)}<option>Not sure yet — I’d like some advice</option></select></label>
        <label>Preferred date <span className="optional">(optional)</span><input name="date" type="date" /></label>
        <label>Anything else we should know? <span className="optional">(optional)</span><textarea name="message" rows={4} placeholder="Tell us a little about the look you have in mind…" /></label>
        <button className="gold form-submit" type="submit"><MessageCircle /> Continue on WhatsApp <ArrowRight /></button>
        {submitted && <p className="form-success"><Check /> Your message is ready in WhatsApp. Send it to complete your enquiry.</p>}
        <p className="form-note">Your message opens in WhatsApp so we can reply directly.</p>
      </form>
    </section>
  </>;
}

function App() {
  const [page, setPage] = useState<Page>(() => {
    const key = window.location.hash.replace('#', '') as Page;
    return pages.some(([pageKey]) => pageKey === key) ? key : 'home';
  });

  useEffect(() => {
    const updatePage = () => {
      const key = window.location.hash.replace('#', '') as Page;
      setPage(pages.some(([pageKey]) => pageKey === key) ? key : 'home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', updatePage);
    return () => window.removeEventListener('hashchange', updatePage);
  }, []);

  const pageContent: Record<Page, ReactNode> = {
    home: <HomePage />,
    about: <AboutPage />,
    services: <ServicesPage />,
    gallery: <GalleryPage />,
    testimonials: <TestimonialsPage />,
    contact: <ContactPage />,
  };

  return <><Header page={page} /><main key={page}>{pageContent[page]}</main><Footer /></>;
}

createRoot(document.getElementById('root')!).render(<App />);
