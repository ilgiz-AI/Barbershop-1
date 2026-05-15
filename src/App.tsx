import { motion, useScroll, useTransform } from 'motion/react';
import { Menu, X, Scissors, Phone, MapPin, Instagram, Facebook, Clock, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from './lib/utils';
import { MapSection } from './components/MapSection';
import { ChatBot } from './components/ChatBot';
import { StyleSimulator } from './components/StyleSimulator';
import { useLanguage } from './context/LanguageContext';

const services = [
  { name: 'Стрижка у барбера', price: '3 500 ₽', duration: '60 мин' },
  { name: 'Стрижка у топ-барбера', price: '5 000 ₽', duration: '60 мин' },
  { name: 'Стрижка у шефа', price: '7 500 ₽', duration: '90 мин' },
  { name: 'Бритье опасной бритвой', price: '3 000 ₽', duration: '45 мин' },
  { name: 'Дизайн бороды', price: '2 500 ₽', duration: '40 мин' },
  { name: 'Королевское бритье', price: '4 500 ₽', duration: '60 мин' },
  { name: 'Детская стрижка', price: '2 800 ₽', duration: '45 мин' },
  { name: 'Камуфляж седины', price: '2 000 ₽', duration: '30 мин' },
];

const team = [
  { name: 'Артём', role: 'Шеф-барбер', experience: '12 лет', image: 'https://picsum.photos/seed/barber1/400/500' },
  { name: 'Максим', role: 'Топ-барбер', experience: '8 лет', image: 'https://picsum.photos/seed/barber2/400/500' },
  { name: 'Игорь', role: 'Барбер', experience: '5 лет', image: 'https://picsum.photos/seed/barber3/400/500' },
];

function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500 py-4 px-6 md:px-12 flex items-center justify-between",
      isScrolled ? "bg-black/90 backdrop-blur-md border-b border-gold/20 py-3" : "bg-transparent"
    )}>
      <div className="flex items-center gap-2">
        <Scissors className="text-gold w-6 h-6 md:w-8 md:h-8" />
        <span className="font-serif text-xl md:text-2xl tracking-widest uppercase font-bold text-gold">{t.hero.title1}</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8">
        <div className="flex items-center gap-6 mr-4 border-r border-gold/20 pr-8">
          {(['ru', 'en', 'ky'] as const).map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={cn(
                "text-[10px] uppercase tracking-widest font-bold transition-all",
                language === lang ? "text-gold" : "text-neutral-500 hover:text-neutral-300"
              )}
            >
              {lang}
            </button>
          ))}
        </div>
        {[
          { label: t.nav.services, id: 'services' },
          { label: t.nav.masters, id: 'masters' },
          { label: t.nav.contacts, id: 'contacts' }
        ].map((item) => (
          <a 
            key={item.id} 
            href={`#${item.id}`} 
            className="text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-400 hover:text-gold transition-colors"
          >
            {item.label}
          </a>
        ))}
        <button className="bg-gold hover:bg-dark-gold text-black px-6 py-2.5 rounded-none text-[11px] font-bold uppercase tracking-widest transition-all">
          {t.nav.book}
        </button>
      </div>

      <button className="md:hidden text-gold" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        {isMenuOpen ? <X /> : <Menu />}
      </button>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-neutral-950 border-b border-gold/20 flex flex-col items-center py-10 gap-6 md:hidden"
        >
          {['Услуги', 'Мастера', 'Контакты'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)} className="text-xs uppercase tracking-widest font-semibold text-neutral-300">
              {item}
            </a>
          ))}
          <button className="bg-gold text-black px-8 py-3 rounded-none text-xs font-bold uppercase tracking-widest">
            Записаться
          </button>
        </motion.div>
      )}
    </nav>
  );
}

function Hero() {
  const { t } = useLanguage();
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center pt-20">
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop" 
          alt="Premium Barbershop Interior"
          className="w-full h-full object-cover opacity-50 contrast-125"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black" />
      </motion.div>

      <div className="relative z-10 text-center px-4 max-w-5xl">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gold uppercase tracking-[0.5em] text-[10px] md:text-xs font-bold mb-6"
        >
          {t.hero.subtitle}
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-[10vw] font-serif leading-[0.9] mb-8 tracking-tighter"
        >
          {t.hero.title1} <br />
          <span className="italic text-gold/90 font-light">{t.hero.title2}</span>
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <button className="border border-gold text-gold hover:bg-gold hover:text-black px-10 py-4 rounded-none text-xs font-bold uppercase tracking-[0.3em] transition-all min-w-[240px]">
            {t.hero.button}
          </button>
          <div className="flex items-center gap-8 text-neutral-400">
             <div className="flex flex-col items-center">
               <span className="text-xl font-serif text-white tracking-widest">10:00 — 22:00</span>
               <span className="text-[10px] uppercase tracking-widest opacity-60">{t.hero.daily}</span>
             </div>
          </div>
        </motion.div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-4 text-neutral-500 animate-bounce cursor-pointer">
        <div className="w-[1px] h-12 bg-gold/50" />
      </div>
    </section>
  );
}

function SectionHeader({ title, subtitle, align = 'center' }: { title: string, subtitle: string, align?: 'center' | 'left' }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn("mb-16 md:mb-24", align === 'center' ? "text-center" : "text-left")}
    >
      <p className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold mb-4">{subtitle}</p>
      <h2 className="text-4xl md:text-6xl font-serif leading-tight">{title}</h2>
    </motion.div>
  );
}

export default function App() {
  const { t } = useLanguage();
  
  const team = [
    { name: 'Артём', role: t.masters.roles.chef, experience: '12 лет', image: 'https://picsum.photos/seed/barber1/400/500' },
    { name: 'Максим', role: t.masters.roles.top, experience: '8 лет', image: 'https://picsum.photos/seed/barber2/400/500' },
    { name: 'Игорь', role: t.masters.roles.barber, experience: '5 лет', image: 'https://picsum.photos/seed/barber3/400/500' },
  ];

  return (
    <div className="min-h-screen bg-black selection:bg-gold selection:text-black">
      <Navbar />
      
      <Hero />

      {/* Services Section */}
      <section id="services" className="py-24 md:py-40 px-6 md:px-12 bg-neutral-950 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-gold/5 blur-[120px] rounded-full" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionHeader title={t.services.title} subtitle={t.services.subtitle} />
          
          <div className="grid md:grid-cols-2 gap-x-20 gap-y-8">
            {t.services.items.map((service, idx) => (
              <motion.div 
                key={service.name}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="group flex items-end justify-between border-b border-neutral-800 pb-4 hover:border-gold/50 transition-colors cursor-default"
              >
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg md:text-xl font-medium group-hover:text-gold transition-colors">{service.name}</h3>
                  <span className="text-[10px] uppercase tracking-widest text-neutral-500">{service.duration}</span>
                </div>
                <div className="text-xl font-serif text-gold">{service.price}</div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-20 text-center"
          >
            <p className="text-neutral-500 italic font-serif text-lg max-w-2xl mx-auto">
              {t.services.quote}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Masters Section */}
      <section id="masters" className="py-24 md:py-40 px-6 md:px-12 bg-black">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title={t.masters.title} subtitle={t.masters.subtitle} />
          
          <div className="grid md:grid-cols-3 gap-12">
            {team.map((member, idx) => (
              <motion.div 
                key={member.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative"
              >
                <div className="aspect-[3/4] overflow-hidden mb-6 relative">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors" />
                </div>
                <h3 className="text-2xl font-serif mb-1 group-hover:text-gold transition-colors">{member.name}</h3>
                <p className="text-gold uppercase tracking-[0.2em] text-[10px] font-bold mb-2">{member.role}</p>
                <p className="text-neutral-500 text-sm font-light">{t.masters.exp}: {member.experience}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-40 px-6 relative bg-neutral-900 border-y border-neutral-800">
        <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <Scissors className="w-12 h-12 text-gold/30 mx-auto mb-10" />
              <h2 className="text-3xl md:text-5xl font-serif italic font-light leading-relaxed mb-12">
                {t.booking.quote}
              </h2>
              <div className="w-16 h-[1px] bg-gold mx-auto mb-10" />
              <button className="bg-transparent border border-gold/40 text-gold hover:bg-gold hover:text-black px-12 py-5 rounded-none text-xs font-bold uppercase tracking-[0.4em] transition-all">
                {t.booking.button}
              </button>
            </motion.div>
        </div>
      </section>

      {/* AI Style Simulator */}
      <StyleSimulator />

      {/* Map Section */}
      <MapSection />

      {/* Contacts Footer */}
      <footer id="contacts" className="bg-black pt-24 pb-12 px-6 md:px-12 border-t border-neutral-900">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-16 mb-20">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <Scissors className="text-gold w-8 h-8" />
              <span className="font-serif text-2xl tracking-widest uppercase font-bold text-gold">{t.hero.title1}</span>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed mb-8">
              {t.footer.description}
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-neutral-800 flex items-center justify-center text-neutral-400 hover:border-gold hover:text-gold transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-neutral-800 flex items-center justify-center text-neutral-400 hover:border-gold hover:text-gold transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-serif text-xl mb-8">{t.footer.contacts}</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <MapPin className="text-gold w-5 h-5 flex-shrink-0" />
                <span className="text-neutral-400 text-sm">Москва, ул. Тверская, 12, стр. 1</span>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="text-gold w-5 h-5 flex-shrink-0" />
                <span className="text-neutral-400 text-sm">+7 (495) 000-00-00</span>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="text-gold w-5 h-5 flex-shrink-0" />
                <span className="text-neutral-400 text-sm">{t.hero.daily}: 10:00 — 22:00</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-serif text-xl mb-8">{t.footer.navigation}</h4>
            <ul className="space-y-4">
              {['Главная', t.nav.services, t.nav.masters, 'Галерея', 'Отзывы'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-neutral-400 text-sm hover:text-gold transition-all">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif text-xl mb-8">{t.footer.subscription}</h4>
            <p className="text-neutral-400 text-sm mb-6">{t.footer.subscribeDesc}</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="E-mail" 
                className="bg-neutral-900 border border-neutral-800 px-4 py-2 text-sm w-full focus:outline-none focus:border-gold/50"
              />
              <button className="bg-gold text-black p-2">
                <Scissors size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-10 border-t border-neutral-900 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] uppercase tracking-widest text-neutral-600">
          <p>© 2026 {t.hero.title1} {t.hero.title2} Москва. {t.footer.rights}</p>
          <div className="flex gap-10">
            <a href="#" className="hover:text-neutral-400">{t.footer.policy}</a>
            <a href="#" className="hover:text-neutral-400">{t.footer.offer}</a>
          </div>
        </div>
      </footer>
      <ChatBot />
    </div>
  );
}
