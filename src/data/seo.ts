import type { Locale } from '../i18n/ui';

/**
 * Search-engine titles (<title>, ~50–62 chars) and meta descriptions (~140–160 chars).
 * Each page targets its own keywords; titles already include the brand, so the
 * layout does not append another suffix.
 */
type Meta = { title: string; description: string };
export type SeoPage = 'home' | 'villa-kokkali' | 'alinda-beach-house' | 'alinda-suite' | 'leros' | 'contact';

export const seo: Record<SeoPage, Record<Locale, Meta>> = {
  home: {
    en: {
      title: 'Luxury Villas in Leros · Private Pool & Beachfront | Palatino',
      description: 'Private luxury villas in Leros, Greece: a pool villa near Kokkali beach and two beachfront homes on Alinda Bay. Calm, private stays in the Dodecanese.',
    },
    el: {
      title: 'Πολυτελείς Βίλες στη Λέρο · Πισίνα & Παραλία | Palatino',
      description: 'Πολυτελής διαμονή στη Λέρο: βίλα με ιδιωτική πισίνα κοντά στην παραλία Κόκκαλη και δύο σπίτια πάνω στην παραλία των Αλίντων. Ηρεμία και ιδιωτικότητα.',
    },
    tr: {
      title: 'Leros’ta Lüks Villalar · Havuzlu & Denize Sıfır | Palatino',
      description: 'Leros adasında lüks konaklama: Kokkali plajına yakın özel havuzlu villa ve Alinda Koyu’nda denize sıfır iki ev. Onikiadalar’da huzurlu, özel bir tatil.',
    },
  },
  'villa-kokkali': {
    en: {
      title: 'Villa Kokkali, Leros · Private Pool Villa for 8 | Palatino',
      description: 'Private pool villa in Leros, 80 m from Kokkali beach: 200 m², four double bedrooms, sleeps 8, set in a quiet 850 m² garden with sea views. Book direct.',
    },
    el: {
      title: 'Βίλα Κόκκαλη, Λέρος · Βίλα με Ιδιωτική Πισίνα για 8 | Palatino',
      description: 'Βίλα με ιδιωτική πισίνα στη Λέρο, 80 μ. από την παραλία Κόκκαλη: 200 τ.μ., τέσσερα διπλά υπνοδωμάτια, έως 8 άτομα, σε ήσυχο κήπο 850 τ.μ. Απευθείας κράτηση.',
    },
    tr: {
      title: 'Villa Kokkali, Leros · 8 Kişilik Özel Havuzlu Villa | Palatino',
      description: 'Leros’ta Kokkali plajına 80 m mesafede özel havuzlu kiralık villa: 200 m², dört çift kişilik yatak odası, 8 kişilik, 850 m² sakin bahçe. Doğrudan rezervasyon.',
    },
  },
  'alinda-beach-house': {
    en: {
      title: 'Alinda Beach House · Beachfront Home in Leros | Palatino',
      description: 'Beachfront holiday home on Alinda beach, Leros: three bedrooms, sleeps 8, and a 150 m² terrace opening onto the sand with views of the Castle. Book direct.',
    },
    el: {
      title: 'Σπίτι στην Παραλία Αλίντων · Λέρος | Palatino',
      description: 'Σπίτι πάνω στην παραλία των Αλίντων στη Λέρο: τρία υπνοδωμάτια, έως 8 άτομα και βεράντα 150 τ.μ. πάνω στην άμμο με θέα το Κάστρο. Απευθείας κράτηση.',
    },
    tr: {
      title: 'Alinda Plaj Evi · Leros’ta Denize Sıfır Ev | Palatino',
      description: 'Leros’ta Alinda plajında denize sıfır tatil evi: üç yatak odası, 8 kişilik ve kumsala açılan, Kale manzaralı 150 m² teras. Doğrudan rezervasyon.',
    },
  },
  'alinda-suite': {
    en: {
      title: 'Alinda Beach Suite · Beachfront Suite in Leros | Palatino',
      description: 'Beachfront suite for two adults and up to two children on Alinda beach, Leros, with a 50 m² private yard opening onto the sand and views across the bay to the Castle. Book direct.',
    },
    el: {
      title: 'Σουίτα Αλίντων · Σουίτα στην Παραλία, Λέρος | Palatino',
      description: 'Σουίτα για 2 ενήλικες και έως 2 παιδιά πάνω στην παραλία των Αλίντων στη Λέρο, με ιδιωτική αυλή 50 τ.μ. που βγαίνει στην άμμο και θέα στο Κάστρο. Απευθείας κράτηση.',
    },
    tr: {
      title: 'Alinda Plaj Süiti · Leros’ta Denize Sıfır Süit | Palatino',
      description: 'Leros’ta Alinda plajında 2 yetişkin ve 2 çocuk için denize sıfır süit: kumsala açılan 50 m² özel avlu ve koy ile Kale manzarası. Doğrudan rezervasyon.',
    },
  },
  leros: {
    en: {
      title: 'Leros Island Guide · Sights & How to Get There | Palatino',
      description: 'Discover Leros, a quiet island in the Dodecanese: what to see, the islets you can explore by boat, and how to get here by air, ferry or yacht.',
    },
    el: {
      title: 'Οδηγός Λέρου · Τι να Δείτε & Πώς θα Έρθετε | Palatino',
      description: 'Ανακαλύψτε τη Λέρο, ένα ήσυχο νησί των Δωδεκανήσων: τι να δείτε, τα νησάκια που εξερευνάτε με σκάφος και πώς θα έρθετε με αεροπλάνο, πλοίο ή σκάφος.',
    },
    tr: {
      title: 'Leros Gezi Rehberi · Gezilecek Yerler & Ulaşım | Palatino',
      description: 'Onikiadalar’ın huzurlu adası Leros: gezilecek yerler, tekneyle keşfedilecek adacıklar ve uçak, feribot ya da yatla Leros’a nasıl gidilir.',
    },
  },
  contact: {
    en: {
      title: 'Contact · Book Your Villa in Leros | Palatino Luxury Homes',
      description: 'Contact Palatino Luxury Homes in Leros by phone, WhatsApp or email, or book your private pool villa or beachfront home directly online.',
    },
    el: {
      title: 'Επικοινωνία · Κράτηση Βίλας στη Λέρο | Palatino Luxury Homes',
      description: 'Επικοινωνήστε με την Palatino Luxury Homes στη Λέρο τηλεφωνικά, με WhatsApp ή email, ή κάντε απευθείας κράτηση στη βίλα ή στο σπίτι δίπλα στη θάλασσα.',
    },
    tr: {
      title: 'İletişim · Leros’ta Villa Rezervasyonu | Palatino Luxury Homes',
      description: 'Palatino Luxury Homes ile telefon, WhatsApp veya e-posta ile iletişime geçin ya da Leros’taki havuzlu villanızı veya denize sıfır evinizi doğrudan rezerve edin.',
    },
  },
};
