import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export function MapSection() {
  const { t } = useLanguage();
  // Moscow center / Barber location address
  const address = "Москва, ул. Тверская, 12, стр. 1";
  // Standard embed URL with some filters for styling
  const mapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2245.023223126744!2d37.61081831604675!3d55.75855798055495!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46b54a5a043c7b6d%3A0x2a3e0c7b6d0c7b6d!2z0KLQstC10YDRgdC60LDRjyDRg9C7LiwgMTIsINGB0YLRgC4gMSwg0JzQvtGB0LrQstCwLCAxMjUwMDk!5e0!3m2!1sru!2sru!4v1620720000000!5m2!1sru!2sru`;

  return (
    <section id="location" className="w-full h-[500px] relative bg-neutral-900 overflow-hidden">
      {/* Google Maps Iframe - Styled with CSS filters to match the dark theme */}
      <iframe
        src={mapUrl}
        width="100%"
        height="100%"
        style={{ 
          border: 0, 
          filter: 'grayscale(0.3) contrast(1) brightness(1.05)',
        }}
        allowFullScreen={true}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Google Map"
        className="absolute inset-0"
      ></iframe>
      
      {/* Overlays to blend with the design */}
      <div className="absolute inset-0 pointer-events-none bg-black/10" />
      <div className="absolute inset-0 pointer-events-none border-y border-gold/10" />
      
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-full h-full max-w-7xl mx-auto px-6 md:px-12 relative">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="absolute top-1/2 -translate-y-1/2 left-6 md:left-12 z-10 bg-black/90 backdrop-blur-md p-8 border border-gold/30 max-w-[320px] pointer-events-auto"
          >
            <h3 className="text-2xl font-serif mb-2 text-gold">{t.chat.status === 'Online' ? 'Find Us' : t.chat.status === 'Онлайн' ? 'Как нас найти' : 'Бизди кантип тапса болот'}</h3>
            <p className="text-neutral-300 font-light mb-6 text-sm leading-relaxed">
              {address}<br/>
              {t.hero.title1} "Старый Город"
            </p>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-gold uppercase tracking-widest text-[9px] font-bold mb-1">{t.hero.daily}</h4>
                <p className="text-neutral-400 text-sm">10:00 — 22:00</p>
              </div>
              <div>
                <h4 className="text-gold uppercase tracking-widest text-[9px] font-bold mb-1">{t.footer.contacts}</h4>
                <p className="text-neutral-400 text-sm">+7 (495) 000-00-00</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
