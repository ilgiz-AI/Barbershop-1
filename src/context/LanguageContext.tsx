import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'ru' | 'en' | 'ky';

interface Translations {
  nav: {
    services: string;
    masters: string;
    contacts: string;
    book: string;
  };
  hero: {
    subtitle: string;
    title1: string;
    title2: string;
    button: string;
    daily: string;
  };
  services: {
    title: string;
    subtitle: string;
    quote: string;
    items: { name: string; price: string; duration: string }[];
  };
  masters: {
    title: string;
    subtitle: string;
    exp: string;
    roles: { chef: string; top: string; barber: string };
  };
  booking: {
    quote: string;
    button: string;
  };
  footer: {
    description: string;
    contacts: string;
    navigation: string;
    subscription: string;
    subscribeDesc: string;
    rights: string;
    policy: string;
    offer: string;
  };
  simulator: {
    title: string;
    subtitle: string;
    upload: string;
    analyzing: string;
    result: string;
    styles: string[];
    description: string;
  };
  chat: {
    title: string;
    status: string;
    welcome: string;
    placeholder: string;
    error: string;
  };
}

const translations: Record<Language, Translations> = {
  ru: {
    nav: { services: 'Услуги', masters: 'Мастера', contacts: 'Контакты', book: 'Записаться' },
    hero: { subtitle: 'Традиции • Стиль • Москва', title1: 'Особняк', title2: 'Барбершоп', button: 'Выбрать услугу', daily: 'Ежедневно' },
    services: {
      title: 'Услуги и Прайс',
      subtitle: 'Искусство груминга',
      quote: '"В Особняке мы не просто стрижем. Мы создаем образ, который подчеркивает ваш характер и статус."',
      items: [
        { name: 'Стрижка у барбера', price: '3 500 ₽', duration: '60 мин' },
        { name: 'Стрижка у топ-барбера', price: '5 000 ₽', duration: '60 мин' },
        { name: 'Стрижка у шефа', price: '7 500 ₽', duration: '90 мин' },
        { name: 'Бритье опасной бритвой', price: '3 000 ₽', duration: '45 мин' },
        { name: 'Дизайн бороды', price: '2 500 ₽', duration: '40 мин' },
        { name: 'Королевское бритье', price: '4 500 ₽', duration: '60 мин' },
        { name: 'Детская стрижка', price: '2 800 ₽', duration: '45 мин' },
        { name: 'Камуфляж седины', price: '2 000 ₽', duration: '30 мин' },
      ]
    },
    masters: {
      title: 'Наши Мастера',
      subtitle: 'Команда профессионалов',
      exp: 'Стаж работы',
      roles: { chef: 'Шеф-барбер', top: 'Топ-барбер', barber: 'Барбер' }
    },
    booking: {
      quote: 'Стрижка — это не просто процедура. Это ритуал, во время которого мужчина возвращается к себе.',
      button: 'Стать частью клуба'
    },
    footer: {
      description: 'Премиальный барбершоп в Москве. Сочетаем вековую классику и современный стиль.',
      contacts: 'Контакты',
      navigation: 'Навигация',
      subscription: 'Подписка',
      subscribeDesc: 'Подпишитесь на новости и спецпредложения нашего клуба.',
      rights: 'Все права защищены.',
      policy: 'Политика конфиденциальности',
      offer: 'Публичная оферта'
    },
    chat: {
      title: 'Ассистент',
      status: 'Онлайн',
      welcome: 'Приветствуем в Особняке! Я ваш персональный ассистент. Чем могу быть полезен?',
      placeholder: 'Задайте вопрос...',
      error: 'Ой, что-то пошло не так. Попробуйте еще раз.'
    },
    simulator: {
      title: 'ИИ Студия Стиля',
      subtitle: 'Подберите идеальную стрижку',
      upload: 'Загрузите фото для анализа',
      analyzing: 'ИИ анализирует ваши черты лица...',
      result: 'Рекомендация стилиста:',
      styles: ['Классический Фейд', 'Андеркат', 'Кроп', 'Топ Кнот', 'Помпадур'],
      description: 'Наша нейросеть проанализирует вашу форму лица и предложит наиболее подходящие варианты.'
    }
  },
  en: {
    nav: { services: 'Services', masters: 'Masters', contacts: 'Contacts', book: 'Book Now' },
    hero: { subtitle: 'Traditions • Style • Moscow', title1: 'The Mansion', title2: 'Barbershop', button: 'Choose Service', daily: 'Daily' },
    services: {
      title: 'Services & Pricing',
      subtitle: 'Art of Grooming',
      quote: '"At The Mansion, we don\'t just cut hair. We create an image that emphasizes your character and status."',
      items: [
        { name: 'Barber Cut', price: '3 500 ₽', duration: '60 min' },
        { name: 'Top Barber Cut', price: '5 000 ₽', duration: '60 min' },
        { name: 'Executive Cut', price: '7 500 ₽', duration: '90 min' },
        { name: 'Straight Razor Shave', price: '3 000 ₽', duration: '45 min' },
        { name: 'Beard Design', price: '2 500 ₽', duration: '40 min' },
        { name: 'Royal Shave', price: '4 500 ₽', duration: '60 min' },
        { name: 'Kids Cut', price: '2 800 ₽', duration: '45 min' },
        { name: 'Grey Camouflage', price: '2 000 ₽', duration: '30 min' },
      ]
    },
    masters: {
      title: 'Our Masters',
      subtitle: 'Professional Team',
      exp: 'Experience',
      roles: { chef: 'Chief Barber', top: 'Top Barber', barber: 'Barber' }
    },
    booking: {
      quote: 'A haircut is not just a procedure. It is a ritual during which a man returns to himself.',
      button: 'Join the Club'
    },
    footer: {
      description: 'Premium barbershop in Moscow. Combining centuries-old classics and modern style.',
      contacts: 'Contacts',
      navigation: 'Navigation',
      subscription: 'Subscription',
      subscribeDesc: 'Subscribe to our club\'s news and special offers.',
      rights: 'All rights reserved.',
      policy: 'Privacy Policy',
      offer: 'Public Offer'
    },
    chat: {
      title: 'Assistant',
      status: 'Online',
      welcome: 'Welcome to The Mansion! I am your personal assistant. How can I help you?',
      placeholder: 'Ask a question...',
      error: 'Oops, something went wrong. Please try again.'
    },
    simulator: {
      title: 'AI Style Studio',
      subtitle: 'Find Your Perfect Cut',
      upload: 'Upload photo for analysis',
      analyzing: 'AI is analyzing your facial features...',
      result: 'Stylist Recommendation:',
      styles: ['Classic Fade', 'Undercut', 'Crop', 'Top Knot', 'Pompadour'],
      description: 'Our neural network will analyze your face shape and suggest the most suitable options.'
    }
  },
  ky: {
    nav: { services: 'Кызматтар', masters: 'Усталар', contacts: 'Байланыштар', book: 'Жазылуу' },
    hero: { subtitle: 'Салт • Стиль • Москва', title1: 'Особняк', title2: 'Барбершоп', button: 'Кызматты тандоо', daily: 'Күн сайын' },
    services: {
      title: 'Кызматтар жана Баалар',
      subtitle: 'Груминг искусствосу',
      quote: '"Особнякта биз жөн гана чач албайбыз. Биз сиздин мүнөзүңүздү жана статусуңузду баса белгилеген образды түзөбүз."',
      items: [
        { name: 'Барбердин чач алуусу', price: '3 500 ₽', duration: '60 мүн' },
        { name: 'Топ-барбердин чач алуусу', price: '5 000 ₽', duration: '60 мүн' },
        { name: 'Шефтин чач алуусу', price: '7 500 ₽', duration: '90 мүн' },
        { name: 'Устара менен алуу', price: '3 000 ₽', duration: '45 мүн' },
        { name: 'Сакалдын дизайны', price: '2 500 ₽', duration: '40 мүн' },
        { name: 'Падышача алуу', price: '4 500 ₽', duration: '60 мүн' },
        { name: 'Балдар үчүн чач алуу', price: '2 800 ₽', duration: '45 мүн' },
        { name: 'Агарган чачты боёо', price: '2 000 ₽', duration: '30 мүн' },
      ]
    },
    masters: {
      title: 'Биздин Усталар',
      subtitle: 'Профессионалдуу команда',
      exp: 'Иш тажрыйбасы',
      roles: { chef: 'Шеф-барбер', top: 'Топ-барбер', barber: 'Барбер' }
    },
    booking: {
      quote: 'Чач алуу — бул жөн гана процедура эмес. Бул эркек өзүнө кайтып келген ырым.',
      button: 'Клубга мүчө болуу'
    },
    footer: {
      description: 'Москвадагы премиалдык барбершоп. Кылымдар бою сакталган классиканы жана заманбап стилди айкалыштырабыз.',
      contacts: 'Байланыштар',
      navigation: 'Навигация',
      subscription: 'Жазылуу',
      subscribeDesc: 'Клубубуздун жаңылыктарына жана атайын сунуштарына жазылыңыз.',
      rights: 'Бардык укуктар корголгон.',
      policy: 'Купуялык саясаты',
      offer: 'Публикалык оферта'
    },
    chat: {
      title: 'Ассистент',
      status: 'Онлайн',
      welcome: 'Особнякка кош келиңиз! Мен сиздин жеке ассистентиңизмин. Сизге кантип жардам бере алам?',
      placeholder: 'Суроо бериңиз...',
      error: 'Аттиң, ката кетти. Кайра аракет кылып көрүңүз.'
    },
    simulator: {
      title: 'ИИ Стиль Студиясы',
      subtitle: 'Идеалдуу чач алууну тандаңыз',
      upload: 'Анализ үчүн сүрөт жүктөө',
      analyzing: 'ИИ сиздин бет түзүлүшүңүздү анализдөөдө...',
      result: 'Стилисттин сунушу:',
      styles: ['Классикалык Фейд', 'Андеркат', 'Кроп', 'Топ Кнот', 'Помпадур'],
      description: 'Биздин нейротармак сиздин бет формаңызды анализдеп, эң ылайыктуу варианттарды сунуштайт.'
    }
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('ru');

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
