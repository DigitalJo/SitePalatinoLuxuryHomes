export const locales = ['en', 'el', 'tr'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeMeta: Record<Locale, { label: string; short: string; htmlLang: string; og: string }> = {
  en: { label: 'English', short: 'EN', htmlLang: 'en', og: 'en_GB' },
  el: { label: 'Ελληνικά', short: 'EL', htmlLang: 'el', og: 'el_GR' },
  tr: { label: 'Türkçe', short: 'TR', htmlLang: 'tr', og: 'tr_TR' },
};

export const BOOKING_URL = 'https://booking.smoobu.com/9A1822721';
export const CONTACT = {
  phoneDisplay: '+30 697 281 5636',
  phoneHref: 'tel:+306972815636',
  whatsapp: 'https://wa.me/306972815636',
  email: 'info@palatino-luxuryhomes.gr',
  instagram: 'https://www.instagram.com/palatinoluxuryhomes/',
  instagramHandle: '@palatinoluxuryhomes',
};

/** Google Business Profiles (one per location). Stable CID links + map pins. */
export const PROFILES = {
  alinda: {
    url: 'https://maps.google.com/?cid=10129372841481667438',
    lat: 37.1655345,
    lng: 26.8361165,
    place: { en: 'Alinda', el: 'Άλιντα', tr: 'Alinda' },
    postalCode: '854 00',
  },
  kokkali: {
    url: 'https://maps.google.com/?cid=259005001264849879',
    lat: 37.1557866,
    lng: 26.820219,
    place: { en: 'Kokkali', el: 'Κόκκαλη', tr: 'Kokkali' },
    postalCode: '854 00',
  },
} as const;
export type ProfileKey = keyof typeof PROFILES;

/** Build a localized path. Default locale has no prefix. */
export function localizePath(path: string, locale: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === defaultLocale) return clean;
  return clean === '/' ? `/${locale}/` : `/${locale}${clean}`;
}

/** Strip the locale prefix from a pathname. */
export function unlocalizePath(pathname: string): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length && (locales as readonly string[]).includes(parts[0])) parts.shift();
  return '/' + parts.join('/') + (parts.length ? '/' : '');
}

const en = {
  'nav.homes': 'Residences',
  'nav.leros': 'Leros',
  'nav.contact': 'Contact',
  'nav.book': 'Book your stay',
  'nav.menu': 'Menu',
  'nav.close': 'Close',

  'home.eyebrow': 'Leros · Dodecanese · Greece',
  'home.title': 'Private homes by the Aegean',
  'home.subtitle': 'A villa with a private pool and two beachfront homes on Alinda Bay. Three places to slow down on one of the last unspoiled islands of the Dodecanese.',
  'home.scroll': 'Scroll',
  'home.intro.kicker': 'Palatino Luxury Homes',
  'home.intro.statement': 'The island is called Leros. What stays with you afterwards is Eros.',
  'home.intro.body': 'We are a family from Leros, hosting guests in homes we have cared for ourselves. Crisp linen, the sound of the sea, a lemon tree by the door, and someone nearby whenever you need us. Quiet, personal luxury.',
  'home.residences.kicker': 'The residences',
  'home.residences.title': 'Three homes, one island',
  'home.residences.cta': 'Discover',
  'home.island.kicker': 'The island',
  'home.island.title': '53 km² of untouched Aegean',
  'home.island.body': 'Crystal water, hidden coves, colourful harbours and an easy island rhythm. Leros has stayed authentic: no crowds, only castles, tavernas and the sea.',
  'home.island.cta': 'Explore Leros',
  'home.final.title': 'Your summer in Leros starts here',
  'home.final.body': 'Check live availability and book directly with us for the best rate.',

  'stat.area': 'Living space',
  'stat.guests': 'Guests',
  'stat.bedrooms': 'Bedrooms',
  'stat.bathrooms': 'Bathrooms',
  'stat.toBeach': 'To the beach',
  'unit.upTo': 'up to',

  'home.page.overview': 'Overview',
  'home.page.gallery': 'Gallery',
  'home.page.amenities': 'In the home',
  'home.page.location': 'Location',
  'home.page.highlights': 'Highlights',
  'reviews.kicker': 'Guest words',
  'reviews.title': 'In their|own words',
  'reviews.homeTitle': 'What guests say',
  'reviews.note': 'A letter from our guests',
  'reviews.from.en': 'Translated from English',
  'reviews.from.el': 'Translated from Greek',
  'reviews.from.tr': 'Translated from Turkish',
  'home.page.bookTitle': 'Reserve',
  'home.page.bookBody': 'Live availability, instant confirmation and the best rate when you book direct.',
  'home.page.others': 'Other residences',
  'home.page.directions': 'Open in Google Maps',
  'home.page.viewAll': 'View all photos',

  'leros.kicker': 'The island',
  'leros.title': 'Visit once, stay forever',
  'leros.intro': 'A Dodecanese island of 53 km², Leros is one of the last authentic corners of the Aegean, surrounded by small islets you can explore by boat.',
  'leros.reach.title': 'Getting here',
  'leros.see.title': 'Not to be missed',
  'leros.life.title': 'Island life',
  'leros.life.body': 'Excellent tavernas, seaside cafés and bars, a modern hospital and two marinas among the largest in the Aegean. Everything you need, with none of the crowds.',

  'contact.kicker': 'Contact',
  'contact.title': 'We would love to host you',
  'contact.body': 'For questions, special requests or longer stays, reach us directly. We usually reply within a few hours.',
  'contact.phone': 'Phone',
  'contact.email': 'Email',
  'contact.whatsapp': 'WhatsApp',
  'contact.instagram': 'Instagram',
  'contact.maps': 'Google Maps',
  'contact.book': 'Prefer to book now?',

  'footer.tagline': 'Private homes by the Aegean · Leros, Greece',
  'footer.rights': 'All rights reserved.',
  'footer.language': 'Language',

  'lightbox.close': 'Close gallery',
  'lightbox.prev': 'Previous photo',
  'lightbox.next': 'Next photo',
  'skip': 'Skip to content',
} as const;

export type UIKey = keyof typeof en;

const el: Record<UIKey, string> = {
  'nav.homes': 'Κατοικίες',
  'nav.leros': 'Λέρος',
  'nav.contact': 'Επικοινωνία',
  'nav.book': 'Κράτηση',
  'nav.menu': 'Μενού',
  'nav.close': 'Κλείσιμο',

  'home.eyebrow': 'Λέρος · Δωδεκάνησα · Ελλάδα',
  'home.title': 'Ιδιωτικές κατοικίες δίπλα στο Αιγαίο',
  'home.subtitle': 'Μια βίλα με ιδιωτική πισίνα και δύο σπίτια πάνω στην παραλία των Αλίντων. Τρία μέρη για να χαλαρώσετε σε ένα από τα πιο ανέγγιχτα νησιά των Δωδεκανήσων.',
  'home.scroll': 'Κύλιση',
  'home.intro.kicker': 'Palatino Luxury Homes',
  'home.intro.statement': 'Το όνομα του νησιού είναι Λέρος. Αυτό που μένει μετά είναι Έρως.',
  'home.intro.body': 'Είμαστε μια οικογένεια από τη Λέρο και φιλοξενούμε στα σπίτια που φροντίζουμε οι ίδιοι. Ολοκάθαρα λευκά είδη, ο ήχος της θάλασσας, μια λεμονιά στην πόρτα και κάποιος κοντά σας όποτε μας χρειαστείτε. Ήσυχη, προσωπική πολυτέλεια.',
  'home.residences.kicker': 'Οι κατοικίες',
  'home.residences.title': 'Τρία σπίτια, ένα νησί',
  'home.residences.cta': 'Ανακαλύψτε',
  'home.island.kicker': 'Το νησί',
  'home.island.title': '53 τ.χλμ. ανέγγιχτου Αιγαίου',
  'home.island.body': 'Κρυστάλλινα νερά, κρυφοί όρμοι, πολύχρωμα λιμάνια και ο αργός ρυθμός του νησιού. Η Λέρος έμεινε αυθεντική: χωρίς πλήθη, μόνο κάστρα, ταβέρνες και θάλασσα.',
  'home.island.cta': 'Γνωρίστε τη Λέρο',
  'home.final.title': 'Το καλοκαίρι σας στη Λέρο ξεκινά εδώ',
  'home.final.body': 'Δείτε τη διαθεσιμότητα σε πραγματικό χρόνο και κάντε κράτηση απευθείας με εμάς στην καλύτερη τιμή.',

  'stat.area': 'Εμβαδόν',
  'stat.guests': 'Επισκέπτες',
  'stat.bedrooms': 'Υπνοδωμάτια',
  'stat.bathrooms': 'Μπάνια',
  'stat.toBeach': 'Από την παραλία',
  'unit.upTo': 'έως',

  'home.page.overview': 'Επισκόπηση',
  'home.page.gallery': 'Φωτογραφίες',
  'home.page.amenities': 'Στο σπίτι',
  'home.page.location': 'Τοποθεσία',
  'home.page.highlights': 'Ξεχωρίζει για',
  'reviews.kicker': 'Λόγια επισκεπτών',
  'reviews.title': 'Με τα δικά|τους λόγια',
  'reviews.homeTitle': 'Τι λένε οι επισκέπτες',
  'reviews.note': 'Ένα γράμμα από επισκέπτες μας',
  'reviews.from.en': 'Μετάφραση από τα αγγλικά',
  'reviews.from.el': 'Μετάφραση από τα ελληνικά',
  'reviews.from.tr': 'Μετάφραση από τα τουρκικά',
  'home.page.bookTitle': 'Κράτηση',
  'home.page.bookBody': 'Διαθεσιμότητα σε πραγματικό χρόνο, άμεση επιβεβαίωση και η καλύτερη τιμή με απευθείας κράτηση.',
  'home.page.others': 'Άλλες κατοικίες',
  'home.page.directions': 'Άνοιγμα στο Google Maps',
  'home.page.viewAll': 'Όλες οι φωτογραφίες',

  'leros.kicker': 'Το νησί',
  'leros.title': 'Επισκέπτης για μία φορά, για πάντα στη Λέρο',
  'leros.intro': 'Νησί των Δωδεκανήσων με έκταση 53 τ.χλμ., η Λέρος είναι μια από τις τελευταίες αυθεντικές γωνιές του Αιγαίου, περιτριγυρισμένη από νησίδες που μπορείτε να εξερευνήσετε με σκάφος.',
  'leros.reach.title': 'Πώς θα έρθετε',
  'leros.see.title': 'Μην τα χάσετε',
  'leros.life.title': 'Η ζωή στο νησί',
  'leros.life.body': 'Εξαιρετικές ταβέρνες, καφέ και bar δίπλα στη θάλασσα, σύγχρονο νοσοκομείο και δύο από τις μεγαλύτερες μαρίνες του Αιγαίου. Ό,τι χρειάζεστε, χωρίς τα πλήθη.',

  'contact.kicker': 'Επικοινωνία',
  'contact.title': 'Θα χαρούμε να σας φιλοξενήσουμε',
  'contact.body': 'Για ερωτήσεις, ειδικά αιτήματα ή μεγαλύτερες διαμονές, επικοινωνήστε απευθείας μαζί μας. Συνήθως απαντάμε μέσα σε λίγες ώρες.',
  'contact.phone': 'Τηλέφωνο',
  'contact.email': 'Email',
  'contact.whatsapp': 'WhatsApp',
  'contact.instagram': 'Instagram',
  'contact.maps': 'Google Maps',
  'contact.book': 'Θέλετε να κάνετε κράτηση τώρα;',

  'footer.tagline': 'Ιδιωτικές κατοικίες δίπλα στο Αιγαίο · Λέρος',
  'footer.rights': 'Με επιφύλαξη παντός δικαιώματος.',
  'footer.language': 'Γλώσσα',

  'lightbox.close': 'Κλείσιμο',
  'lightbox.prev': 'Προηγούμενη φωτογραφία',
  'lightbox.next': 'Επόμενη φωτογραφία',
  'skip': 'Μετάβαση στο περιεχόμενο',
};

const tr: Record<UIKey, string> = {
  'nav.homes': 'Konutlar',
  'nav.leros': 'Leros',
  'nav.contact': 'İletişim',
  'nav.book': 'Rezervasyon',
  'nav.menu': 'Menü',
  'nav.close': 'Kapat',

  'home.eyebrow': 'Leros · Onikiadalar · Yunanistan',
  'home.title': 'Ege kıyısında özel evler',
  'home.subtitle': 'Özel havuzlu bir villa ve Alinda Koyu’nda denize sıfır iki ev. Onikiadalar’ın el değmemiş son adalarından birinde yavaşlamak için üç özel yer.',
  'home.scroll': 'Kaydır',
  'home.intro.kicker': 'Palatino Luxury Homes',
  'home.intro.statement': 'Adanın adı Leros. Geriye kalan ise Eros.',
  'home.intro.body': 'Leroslu bir aileyiz ve misafirlerimizi kendi özenle baktığımız evlerde ağırlıyoruz. Tertemiz çarşaflar, denizin sesi, kapının önünde bir limon ağacı ve ihtiyacınız olduğunda hep yakınınızda biri. Sakin ve kişisel bir lüks.',
  'home.residences.kicker': 'Konutlar',
  'home.residences.title': 'Üç ev, tek ada',
  'home.residences.cta': 'Keşfedin',
  'home.island.kicker': 'Ada',
  'home.island.title': '53 km² el değmemiş Ege',
  'home.island.body': 'Kristal berraklığında sular, gizli koylar, rengârenk limanlar ve ağır akan ada hayatı. Leros özgünlüğünü korudu: kalabalık yok; yalnızca kaleler, tavernalar ve deniz.',
  'home.island.cta': 'Leros’u keşfedin',
  'home.final.title': 'Leros’taki yazınız burada başlıyor',
  'home.final.body': 'Güncel müsaitliği görün ve en iyi fiyat için doğrudan bizimle rezervasyon yapın.',

  'stat.area': 'Yaşam alanı',
  'stat.guests': 'Misafir',
  'stat.bedrooms': 'Yatak odası',
  'stat.bathrooms': 'Banyo',
  'stat.toBeach': 'Plaja',
  'unit.upTo': 'en fazla',

  'home.page.overview': 'Genel bakış',
  'home.page.gallery': 'Galeri',
  'home.page.amenities': 'Evde neler var',
  'home.page.location': 'Konum',
  'home.page.highlights': 'Öne çıkanlar',
  'reviews.kicker': 'Misafirlerimizden',
  'reviews.title': 'Kendi|sözleriyle',
  'reviews.homeTitle': 'Misafirler ne diyor',
  'reviews.note': 'Misafirlerimizden bir mektup',
  'reviews.from.en': 'İngilizceden çeviri',
  'reviews.from.el': 'Yunancadan çeviri',
  'reviews.from.tr': 'Türkçeden çeviri',
  'home.page.bookTitle': 'Rezervasyon',
  'home.page.bookBody': 'Güncel müsaitlik, anında onay ve doğrudan rezervasyonda en iyi fiyat.',
  'home.page.others': 'Diğer konutlar',
  'home.page.directions': 'Google Haritalar’da aç',
  'home.page.viewAll': 'Tüm fotoğraflar',

  'leros.kicker': 'Ada',
  'leros.title': 'Bir kez gelen, hep Leros’ta kalır',
  'leros.intro': '53 km²’lik bir Onikiadalar adası olan Leros, Ege’nin özgün kalmış son köşelerinden biridir; tekneyle keşfedebileceğiniz küçük adacıklarla çevrilidir.',
  'leros.reach.title': 'Nasıl gelinir',
  'leros.see.title': 'Mutlaka görün',
  'leros.life.title': 'Ada hayatı',
  'leros.life.body': 'Harika tavernalar, deniz kenarında kafeler ve barlar, modern bir hastane ve Ege’nin en büyükleri arasında iki marina. İhtiyacınız olan her şey var, kalabalık yok.',

  'contact.kicker': 'İletişim',
  'contact.title': 'Sizi ağırlamaktan mutluluk duyarız',
  'contact.body': 'Sorularınız, özel istekleriniz veya uzun konaklamalar için bize doğrudan ulaşın. Genellikle birkaç saat içinde yanıt veririz.',
  'contact.phone': 'Telefon',
  'contact.email': 'E-posta',
  'contact.whatsapp': 'WhatsApp',
  'contact.instagram': 'Instagram',
  'contact.maps': 'Google Maps',
  'contact.book': 'Hemen rezervasyon yapmak ister misiniz?',

  'footer.tagline': 'Ege kıyısında özel evler · Leros, Yunanistan',
  'footer.rights': 'Tüm hakları saklıdır.',
  'footer.language': 'Dil',

  'lightbox.close': 'Galeriyi kapat',
  'lightbox.prev': 'Önceki fotoğraf',
  'lightbox.next': 'Sonraki fotoğraf',
  'skip': 'İçeriğe geç',
};

export const ui: Record<Locale, Record<UIKey, string>> = { en, el, tr };

export function useTranslations(locale: Locale) {
  return (key: UIKey) => ui[locale][key] ?? ui[defaultLocale][key];
}
