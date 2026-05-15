export const languages = {
  en: 'English',
  ru: 'Русский',
  uz: "O'zbekcha",
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'ru';

export const ui = {
  en: {
    'nav.home': 'Home',
    'nav.menu': 'Menu',
    'nav.about': 'About',
    'nav.events': 'Events',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',
    'nav.book': 'Book a Table',

    'hero.tagline': 'Where every meal becomes a celebration',
    'hero.subtitle': 'Family restaurant · Premium cuisine · Private events',
    'hero.cta': 'Book a Table',
    'hero.menu': 'View Menu',

    'about.title': 'About Malica',
    'about.text': 'Malica is a family restaurant where warmth and hospitality come first. We create the perfect atmosphere for intimate dinners, family gatherings, and memorable celebrations.',

    'menu.title': 'Our Menu',
    'menu.coming_soon': 'Full menu coming soon',

    'events.title': 'Events & Private Dining',
    'events.subtitle': 'Birthdays · Weddings · Corporate events · Any celebration',
    'events.cta': 'Plan Your Event',

    'gallery.title': 'Gallery',

    'contact.title': 'Find Us',
    'contact.book_title': 'Book a Table',
    'contact.name': 'Your name',
    'contact.phone': 'Phone number',
    'contact.guests': 'Number of guests',
    'contact.date': 'Date',
    'contact.send': 'Send Request',
    'contact.or_call': 'Or call us directly',

    'footer.rights': 'All rights reserved',
  },
  ru: {
    'nav.home': 'Главная',
    'nav.menu': 'Меню',
    'nav.about': 'О нас',
    'nav.events': 'События',
    'nav.gallery': 'Галерея',
    'nav.contact': 'Контакты',
    'nav.book': 'Забронировать',

    'hero.tagline': 'Там, где каждый ужин становится праздником',
    'hero.subtitle': 'Семейный ресторан · Премиальная кухня · Частные мероприятия',
    'hero.cta': 'Забронировать стол',
    'hero.menu': 'Смотреть меню',

    'about.title': 'О ресторане Malica',
    'about.text': 'Malica — это семейный ресторан, где на первом месте тепло и гостеприимство. Мы создаём идеальную атмосферу для уютных ужинов, семейных встреч и незабываемых торжеств.',

    'menu.title': 'Наше меню',
    'menu.coming_soon': 'Полное меню скоро появится',

    'events.title': 'Мероприятия и банкеты',
    'events.subtitle': 'Дни рождения · Свадьбы · Корпоративы · Любые торжества',
    'events.cta': 'Организовать мероприятие',

    'gallery.title': 'Галерея',

    'contact.title': 'Как нас найти',
    'contact.book_title': 'Забронировать стол',
    'contact.name': 'Ваше имя',
    'contact.phone': 'Номер телефона',
    'contact.guests': 'Количество гостей',
    'contact.date': 'Дата',
    'contact.send': 'Отправить заявку',
    'contact.or_call': 'Или позвоните нам',

    'footer.rights': 'Все права защищены',
  },
  uz: {
    'nav.home': 'Bosh sahifa',
    'nav.menu': 'Menyu',
    'nav.about': 'Biz haqimizda',
    'nav.events': 'Tadbirlar',
    'nav.gallery': 'Galereya',
    'nav.contact': 'Aloqa',
    'nav.book': 'Joy band qilish',

    'hero.tagline': 'Har bir ovqat bayramga aylanadigan joy',
    'hero.subtitle': 'Oilaviy restoran · Premium taomlar · Xususiy tadbirlar',
    'hero.cta': 'Stol band qilish',
    'hero.menu': 'Menyuni ko\'rish',

    'about.title': 'Malica haqida',
    'about.text': 'Malica — issiqlik va mehmon-do\'stlik birinchi o\'rinda turadigan oilaviy restoran. Biz qulay kechki ovqatlar, oilaviy yig\'ilishlar va unutilmas bayramlar uchun mukammal muhit yaratamiz.',

    'menu.title': 'Bizning menyu',
    'menu.coming_soon': 'To\'liq menyu tez orada',

    'events.title': 'Tadbirlar va banklar',
    'events.subtitle': 'Tug\'ilgan kunlar · To\'ylar · Korporativ tadbirlar · Har qanday bayram',
    'events.cta': 'Tadbir rejalashtirish',

    'gallery.title': 'Galereya',

    'contact.title': 'Bizni toping',
    'contact.book_title': 'Stol band qilish',
    'contact.name': 'Ismingiz',
    'contact.phone': 'Telefon raqami',
    'contact.guests': 'Mehmonlar soni',
    'contact.date': 'Sana',
    'contact.send': 'Arizani yuborish',
    'contact.or_call': 'Yoki to\'g\'ridan-to\'g\'ri qo\'ng\'iroq qiling',

    'footer.rights': 'Barcha huquqlar himoyalangan',
  },
} as const;

export function t(lang: Lang, key: keyof typeof ui['en']): string {
  return ui[lang][key] ?? ui[defaultLang][key] ?? key;
}

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in languages) return lang as Lang;
  return defaultLang;
}
