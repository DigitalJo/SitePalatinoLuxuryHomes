import type { Locale } from '../i18n/ui';

/**
 * Guest reviews (positive comments only) from Booking.com and Airbnb, 2026 season.
 * `lang` is the language the guest wrote in; the other languages are translations
 * and are labelled as such on the site. Update scores/quotes once a season.
 *
 * Booking listing → site home:
 *   16878582 Villa Kokkali                          → villa-kokkali
 *   16914621 Palatino Seafront Residence            → alinda-beach-house
 *   17039574 Palatino Seaside Retreat, Alinda Beach → alinda-suite
 * Airbnb "3 bedroom house in Alinda" → alinda-beach-house
 * Booking scores are out of 10, Airbnb ratings out of 5 stars.
 */
export type ReviewHome = 'villa-kokkali' | 'alinda-beach-house' | 'alinda-suite';

export interface Review {
  /** Omit for reviews about the hosts in general (shown on the home page only) */
  home?: ReviewHome;
  /** ISO date (review date for Booking, stay date for Airbnb); omit if unknown */
  date?: string;
  /** Booking.com: out of 10 · Airbnb: stars out of 5 */
  score: number;
  source: 'Booking.com' | 'Airbnb';
  lang: Locale;
  text: Record<Locale, string>;
  /** Shown in the "Guest words" strip on the home page */
  featured?: boolean;
}

export const reviews: Review[] = [
  {
    home: 'alinda-beach-house',
    date: '2026-08-20',
    score: 5,
    source: 'Airbnb',
    lang: 'en',
    featured: true,
    text: {
      en: 'Our stay was absolutely wonderful. The location is stunning and even better than it appears in the photos and on the website. The house was very clean, comfortable, and exceptionally well-equipped… The beach is simply amazing and was one of the highlights of our trip… We would gladly return.',
      el: 'Η διαμονή μας ήταν υπέροχη. Η τοποθεσία είναι εκπληκτική, ακόμη καλύτερη απ’ ό,τι στις φωτογραφίες και στην ιστοσελίδα. Το σπίτι ήταν πολύ καθαρό, άνετο και εξαιρετικά καλά εξοπλισμένο… Η παραλία είναι απλώς καταπληκτική και ήταν από τις καλύτερες στιγμές του ταξιδιού μας… Θα ξαναερχόμασταν με χαρά.',
      tr: 'Konaklamamız harikaydı. Konum büyüleyici; fotoğraflarda ve web sitesinde göründüğünden bile güzel. Ev çok temiz, konforlu ve son derece iyi donanımlıydı… Plaj tek kelimeyle muhteşem ve gezimizin en güzel anlarından biriydi… Seve seve yeniden geliriz.',
    },
  },
  {
    home: 'alinda-beach-house',
    date: '2026-08-11',
    score: 5,
    source: 'Airbnb',
    lang: 'en',
    text: {
      en: 'Location and the property was perfect, close to sea and everything. Sevasti was helpful, friendly and she showed a great Greek hospitality.',
      el: 'Η τοποθεσία και το σπίτι ήταν τέλεια, κοντά στη θάλασσα και σε όλα. Η Σεβαστή ήταν εξυπηρετική, φιλική και μας έδειξε την αληθινή ελληνική φιλοξενία.',
      tr: 'Konum ve ev mükemmeldi; denize ve her şeye yakın. Sevasti yardımsever ve güler yüzlüydü, bize harika bir Yunan misafirperverliği gösterdi.',
    },
  },
  {
    score: 5,
    source: 'Airbnb',
    lang: 'en',
    featured: true,
    text: {
      en: 'The hosts are extremely friendly and understanding. They helped us with everything from discovering the island to finding a car. Thanks to Maria and Joe, now we have a family in Leros. Thanks for the memories we will never forget.',
      el: 'Οι οικοδεσπότες είναι εξαιρετικά φιλικοί και με κατανόηση. Μας βοήθησαν σε όλα, από το να ανακαλύψουμε το νησί μέχρι να βρούμε αυτοκίνητο. Χάρη στη Μαρία και τον Joe, τώρα έχουμε οικογένεια στη Λέρο. Ευχαριστούμε για τις αναμνήσεις που δεν θα ξεχάσουμε ποτέ.',
      tr: 'Ev sahipleri son derece güler yüzlü ve anlayışlı. Adayı keşfetmekten araba bulmaya kadar her konuda bize yardım ettiler. Maria ve Joe sayesinde artık Leros’ta bir ailemiz var. Asla unutmayacağımız anılar için teşekkürler.',
    },
  },
  {
    home: 'alinda-suite',
    date: '2026-09-25',
    score: 9,
    source: 'Booking.com',
    lang: 'en',
    featured: true,
    text: {
      en: 'Beachfront and lovely beach right in front with lovely restaurants and supermarket close by. Lovely peaceful apartment and Sevasti was a great host.',
      el: 'Πάνω στη θάλασσα, με υπέροχη παραλία ακριβώς μπροστά και ωραία εστιατόρια και σούπερ μάρκετ κοντά. Υπέροχο, ήσυχο διαμέρισμα, και η Σεβαστή ήταν εξαιρετική οικοδέσποινα.',
      tr: 'Denize sıfır, hemen önünde güzel bir plaj, yakında hoş restoranlar ve market. Huzurlu, çok güzel bir daire; Sevasti harika bir ev sahibiydi.',
    },
  },
  {
    home: 'alinda-beach-house',
    date: '2026-09-21',
    score: 10,
    source: 'Booking.com',
    lang: 'tr',
    text: {
      en: 'A clean, comfortable house. The spacious rooms, the size of the garden and how close it is to the sea are superb.',
      el: 'Ένα καθαρό, άνετο σπίτι. Τα ευρύχωρα δωμάτια, το μέγεθος του κήπου και η απόσταση από τη θάλασσα είναι υπέροχα.',
      tr: 'Temiz, konforlu bir evdi. Odaların genişliği, bahçenin büyüklüğü ve denize mesafesi şahane.',
    },
  },
  {
    home: 'villa-kokkali',
    date: '2026-08-12',
    score: 10,
    source: 'Booking.com',
    lang: 'tr',
    featured: true,
    text: {
      en: 'A clean, well-kept villa. The owner had left us lots of treats. Everything we needed was there. We felt at ease and had no problems at all.',
      el: 'Καθαρή, περιποιημένη βίλα. Ο ιδιοκτήτης μάς είχε αφήσει πολλά κεράσματα. Υπήρχαν όλες οι ανέσεις. Νιώσαμε άνετα και δεν είχαμε κανένα πρόβλημα.',
      tr: 'Tesis temiz, bakımlı bir villa. Sahibi birçok ikram bırakmıştı. Bütün imkânlar mevcuttu. Rahat ettik, hiçbir sorun yaşamadık.',
    },
  },
  {
    home: 'villa-kokkali',
    date: '2026-08-27',
    score: 10,
    source: 'Booking.com',
    lang: 'tr',
    text: {
      en: 'The cleanliness and care were excellent. As several families were staying in the house, we asked for a spare key and they brought it right away. Many thanks for their attention. The pool is lovely.',
      el: 'Η καθαριότητα και η φροντίδα ήταν εξαιρετικές. Επειδή μέναμε αρκετές οικογένειες στο σπίτι, ζητήσαμε ένα επιπλέον κλειδί και μας το έφεραν αμέσως. Ευχαριστούμε πολύ για το ενδιαφέρον. Η πισίνα είναι πολύ όμορφη.',
      tr: 'Temizliği ve ilgileri çok iyiydi. Birkaç aile evde kaldığımız için yedek anahtar istedik, hemen getirdiler. İlgi ve alakaları için çok teşekkürler. Havuz çok güzel.',
    },
  },
  {
    home: 'alinda-suite',
    date: '2026-08-17',
    score: 10,
    source: 'Booking.com',
    lang: 'en',
    text: {
      en: 'Location is perfect right in front of the beach and the apartment was perfect for a beach vacation.',
      el: 'Η τοποθεσία είναι τέλεια, ακριβώς μπροστά στην παραλία, και το διαμέρισμα ήταν ιδανικό για διακοπές δίπλα στη θάλασσα.',
      tr: 'Konum mükemmel, plajın tam önünde; daire bir plaj tatili için kusursuzdu.',
    },
  },
  {
    home: 'alinda-beach-house',
    date: '2026-09-28',
    score: 10,
    source: 'Booking.com',
    lang: 'tr',
    text: {
      en: 'It was in a beautiful spot, the inside of the house was perfect and the garden wonderful. A delightful holiday.',
      el: 'Ήταν σε πανέμορφο σημείο, το εσωτερικό του σπιτιού ήταν τέλειο και ο κήπος υπέροχος. Απολαυστικές διακοπές.',
      tr: 'Çok güzel bir noktadaydı, evin içi mükemmeldi, bahçesi şahaneydi. Keyifli bir tatildi.',
    },
  },
  {
    home: 'alinda-beach-house',
    date: '2026-09-10',
    score: 9,
    source: 'Booking.com',
    lang: 'tr',
    text: {
      en: 'The location, the rooms, the cleanliness and the gifts left for us were wonderful.',
      el: 'Η τοποθεσία, τα δωμάτια, η καθαριότητα και τα δώρα που μας άφησαν ήταν υπέροχα.',
      tr: 'Lokasyon, odalar, temizlik ve bize bırakılan hediyeler harikaydı.',
    },
  },
  {
    home: 'alinda-beach-house',
    date: '2026-09-05',
    score: 10,
    source: 'Booking.com',
    lang: 'en',
    text: {
      en: 'Residence have 3 rooms which are very big and well space. It is by the sea.',
      el: 'Το σπίτι έχει 3 δωμάτια, πολύ μεγάλα και ευρύχωρα. Είναι δίπλα στη θάλασσα.',
      tr: 'Evde çok büyük ve ferah 3 oda var. Denizin hemen kenarında.',
    },
  },
];

export const reviewsFor = (home: ReviewHome) => reviews.filter((r) => r.home === home);
const featuredOrder: (ReviewHome | undefined)[] = ['alinda-beach-house', 'villa-kokkali', 'alinda-suite', undefined];
export const featuredReviews = reviews
  .filter((r) => r.featured)
  .sort((a, b) => featuredOrder.indexOf(a.home) - featuredOrder.indexOf(b.home));

/** Handwritten thank-you note from a guest family (shown as an image). */
export const guestNote = {
  transcript:
    'With a bit of a delay, wanted to say thanks so much for the hospitality and kindness during our stay in Leros. Was a great vacation for all the family and look forward to come next year again. All the best from Bodrum, Istanbul and Dusseldorf. Best regards, the Family',
  from: { en: 'A family from Bodrum, Istanbul & Düsseldorf', el: 'Μια οικογένεια από Μπόντρουμ, Κωνσταντινούπολη & Ντίσελντορφ', tr: 'Bodrum, İstanbul ve Düsseldorf’tan bir aile' },
};
