import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n/ui';

type L = Record<Locale, string>;
type LList = Record<Locale, string[]>;

export interface Home {
  slug: string;
  name: L;
  /** Short label shown above the name, e.g. area of the island */
  area: L;
  tagline: L;
  /** One-paragraph summary used on cards & meta description */
  summary: L;
  /** Long-form story paragraphs */
  story: LList;
  highlights: Record<Locale, { title: string; text: string }[]>;
  amenities: LList;
  location: L;
  nearby: LList;
  /** guests = maximum occupancy; guestsDisplay overrides how it is shown (e.g. "2 + 2") */
  stats: { sqm: number; guests: number; guestsDisplay?: string; bedrooms: number; bathrooms: number; beach: L };
  /** Which Google Business Profile this home belongs to */
  profile: 'alinda' | 'kokkali';
  images: ImageMetadata[];
  /** Index into images used as hero/card cover */
  cover: number;
  /** Alternative photo for card hover */
  hover: number;
}

const all = import.meta.glob<{ default: ImageMetadata }>('../assets/homes/**/*.{webp,jpg,png}', { eager: true });

function imagesFor(slug: string): ImageMetadata[] {
  return Object.entries(all)
    .filter(([p]) => p.includes(`/homes/${slug}/`) && !p.includes('night-'))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, m]) => m.default);
}

export function nightImages(slug: string): ImageMetadata[] {
  return Object.entries(all)
    .filter(([p]) => p.includes(`/homes/${slug}/night-`))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, m]) => m.default);
}

export const homes: Home[] = [
  {
    slug: 'villa-kokkali',
    name: { en: 'Villa Kokkali', el: 'Βίλα Κόκκαλη', tr: 'Villa Kokkali' },
    area: { en: 'Kokkali · Agios Isidoros', el: 'Κόκκαλη · Άγιος Ισίδωρος', tr: 'Kokkali · Agios Isidoros' },
    tagline: {
      en: 'A private pool, a garden of fig and lemon trees, and the sea eighty metres away.',
      el: 'Ιδιωτική πισίνα, κήπος με συκιές και λεμονιές, και η θάλασσα στα ογδόντα μέτρα.',
      tr: 'Özel havuz, incir ve limon ağaçlarıyla dolu bir bahçe ve yalnızca seksen metre ötede deniz.',
    },
    summary: {
      en: 'A 200 m² two-storey villa on an 850 m² plot, with a private pool, four double bedrooms and views towards the chapel of Agios Isidoros.',
      el: 'Διώροφη βίλα 200 τ.μ. σε οικόπεδο 850 τ.μ., με ιδιωτική πισίνα, τέσσερα διπλά υπνοδωμάτια και θέα προς το εκκλησάκι του Αγίου Ισιδώρου.',
      tr: '850 m² arsa üzerinde 200 m² iki katlı villa: özel havuz, dört çift kişilik yatak odası ve Agios Isidoros şapeline bakan manzara.',
    },
    story: {
      en: [
        'Eighty metres from the front door lies the beach of Kokkali, facing the little chapel of Agios Isidoros, built on a rock in the sea. Villa Kokkali stands on an 850 m² plot planted with olive, fig, lemon, orange, mulberry and almond trees, twenty vines and aromatic herbs.',
        'At its heart is a private pool, surrounded by the garden. A covered veranda with a wooden pergola looks over the water and the sea. Inside, the living and dining room has a fireplace and a table for eight, and the lounge has views of the sea.',
        'Upstairs are four spacious double bedrooms, each with premium mattresses and linen, air conditioning, a TV and paintings of Leros landscapes. The airport is 3 km away and Alinda 1.5 km, right in the centre of the island.',
      ],
      el: [
        'Ογδόντα μέτρα από την είσοδο βρίσκεται η παραλία της Κόκκαλης, με θέα το εκκλησάκι του Αγίου Ισιδώρου πάνω στον βράχο μέσα στη θάλασσα. Η Βίλα Κόκκαλη είναι χτισμένη σε οικόπεδο 850 τ.μ. με ελιές, συκιές, λεμονιές, πορτοκαλιές, μουριά, αμυγδαλιές, είκοσι αμπέλια και αρωματικά φυτά.',
        'Στην καρδιά της βρίσκεται μια ιδιωτική πισίνα, μέσα στον κήπο. Η σκεπαστή βεράντα με την ξύλινη πέργκολα βλέπει στην πισίνα και τη θάλασσα. Μέσα, το σαλόνι-τραπεζαρία έχει τζάκι και τραπέζι για οκτώ, και το καθιστικό έχει θέα στη θάλασσα.',
        'Στον όροφο υπάρχουν τέσσερα ευρύχωρα διπλά υπνοδωμάτια, το καθένα με κορυφαίας ποιότητας στρώματα και λευκά είδη, κλιματισμό, τηλεόραση και πίνακες με τοπία της Λέρου. Το αεροδρόμιο απέχει 3 χλμ. και τα Άλιντα 1,5 χλμ., στο κέντρο του νησιού.',
      ],
      tr: [
        'Ön kapıdan seksen metre ötede, denizdeki bir kayanın üzerine kurulmuş küçük Agios Isidoros şapeline bakan Kokkali plajı uzanır. Villa Kokkali; zeytin, incir, limon, portakal, dut ve badem ağaçları, yirmi asma ve aromatik bitkilerle dolu 850 m²’lik bir arsada yer alır.',
        'Kalbinde, bahçenin ortasında özel bir havuz var. Ahşap pergolalı kapalı veranda havuza ve denize bakar. İçeride şömineli, sekiz kişilik masalı oturma-yemek odası ve deniz manzaralı bir salon bulunur.',
        'Üst katta, her biri birinci sınıf yatak ve nevresimler, klima, TV ve Leros manzaralı tablolarla donatılmış dört geniş çift kişilik yatak odası yer alır. Havalimanı 3 km, Alinda 1,5 km uzaklıktadır. Adanın tam merkezindesiniz.',
      ],
    },
    highlights: {
      en: [
        { title: 'Private pool', text: 'Your own pool in the garden, with views towards the sea.' },
        { title: '850 m² garden', text: 'Olive, fig, citrus and almond trees, vines and herbs.' },
        { title: '80 m to the sea', text: 'Kokkali beach, facing the chapel of Agios Isidoros.' },
      ],
      el: [
        { title: 'Ιδιωτική πισίνα', text: 'Δική σας πισίνα μέσα στον κήπο, με θέα προς τη θάλασσα.' },
        { title: 'Κήπος 850 τ.μ.', text: 'Ελιές, συκιές, εσπεριδοειδή, αμυγδαλιές, αμπέλια και βότανα.' },
        { title: '80 μ. από τη θάλασσα', text: 'Παραλία Κόκκαλης, με θέα τον Άγιο Ισίδωρο.' },
      ],
      tr: [
        { title: 'Özel havuz', text: 'Bahçede, denize bakan size ait bir havuz.' },
        { title: '850 m² bahçe', text: 'Zeytin, incir, narenciye ve badem ağaçları, asmalar ve otlar.' },
        { title: 'Denize 80 m', text: 'Agios Isidoros şapeline bakan Kokkali plajı.' },
      ],
    },
    amenities: {
      en: ['Private pool', 'Covered pergola veranda', '4 double bedrooms', 'Fireplace', 'Fully equipped kitchen', 'Espresso & filter coffee', 'Air conditioning throughout', 'Wi-Fi & satellite TV', 'Washer & dryer', 'Private garage', 'In-room safe', 'Automatic garden irrigation'],
      el: ['Ιδιωτική πισίνα', 'Σκεπαστή βεράντα με πέργκολα', '4 διπλά υπνοδωμάτια', 'Τζάκι', 'Πλήρως εξοπλισμένη κουζίνα', 'Καφές espresso & φίλτρου', 'Κλιματισμός παντού', 'Wi-Fi & δορυφορική TV', 'Πλυντήριο & στεγνωτήριο', 'Ιδιωτικό γκαράζ', 'Χρηματοκιβώτιο', 'Αυτόματο πότισμα κήπου'],
      tr: ['Özel havuz', 'Pergolalı kapalı veranda', '4 çift kişilik yatak odası', 'Şömine', 'Tam donanımlı mutfak', 'Espresso ve filtre kahve', 'Her yerde klima', 'Wi-Fi ve uydu TV', 'Çamaşır ve kurutma makinesi', 'Özel garaj', 'Kasa', 'Otomatik bahçe sulama'],
    },
    location: {
      en: 'In the centre of the island, between the airport and Alinda. Quiet, green and a minute’s walk from the sea.',
      el: 'Στο κέντρο του νησιού, ανάμεσα στο αεροδρόμιο και τα Άλιντα. Ήσυχα, καταπράσινα, ένα λεπτό με τα πόδια από τη θάλασσα.',
      tr: 'Adanın merkezinde, havalimanı ile Alinda arasında. Sakin, yemyeşil ve denize bir dakikalık yürüme mesafesinde.',
    },
    nearby: {
      en: ['Kokkali beach: 80 m', 'Shops & supermarket: 1 km', 'Alinda: 1.5 km', 'Leros airport: 3 km'],
      el: ['Παραλία Κόκκαλης: 80 μ.', 'Καταστήματα & supermarket: 1 χλμ.', 'Άλιντα: 1,5 χλμ.', 'Αεροδρόμιο: 3 χλμ.'],
      tr: ['Kokkali plajı: 80 m', 'Dükkanlar ve market: 1 km', 'Alinda: 1,5 km', 'Leros Havalimanı: 3 km'],
    },
    stats: { sqm: 200, guests: 8, bedrooms: 4, bathrooms: 2, beach: { en: '80 m', el: '80 μ.', tr: '80 m' } },
    profile: 'kokkali',
    images: imagesFor('villa-kokkali'),
    cover: 0,
    hover: 3,
  },
  {
    slug: 'alinda-beach-house',
    name: { en: 'Alinda Beach House', el: 'Σπίτι στην Παραλία Αλίντων', tr: 'Alinda Plaj Evi' },
    area: { en: 'Alinda Bay · Beachfront', el: 'Κόλπος Αλίντων · Πάνω στη θάλασσα', tr: 'Alinda Koyu · Denize sıfır' },
    tagline: {
      en: 'Stone walls, a 150 m² terrace and the most beautiful beach on the island right at your feet.',
      el: 'Πέτρινοι τοίχοι, αυλή 150 τ.μ. και η ομορφότερη παραλία του νησιού στα πόδια σας.',
      tr: 'Taş duvarlar, 150 m²’lik bir teras ve adanın en güzel plajı hemen ayaklarınızın dibinde.',
    },
    summary: {
      en: 'A 113 m² beachfront home with three bedrooms, a 50 m² living room with a view, and a 150 m² terrace that opens directly onto Alinda beach, with the Castle beyond.',
      el: 'Σπίτι 113 τ.μ. πάνω στη θάλασσα με τρία υπνοδωμάτια, καθιστικό 50 τ.μ. με θέα και αυλή 150 τ.μ. που καταλήγει στην παραλία των Αλίντων, με φόντο το Κάστρο.',
      tr: 'Üç yatak odalı, 50 m² manzaralı oturma odası ve doğrudan Alinda plajına açılan 150 m² terasıyla denize sıfır 113 m² bir ev. Arka planda Kale.',
    },
    story: {
      en: [
        'Step from the living room onto a 150 m² terrace shaded by trees and lined with old clay amphorae, and keep walking until you reach the sand of Alinda, the most beautiful beach on the island. Across the bay, the Castle of Panagia watches over Agia Marina.',
        'Inside, traditional stone walls and wooden ceilings meet crisp white linen. Three bedrooms, one with a sofa that becomes a double bed, sleep up to eight guests. The 50 m² living room has three seating areas and a view you will not forget.',
        'Next door, a café-snack bar can serve coffee, drinks and food straight to your terrace. A free municipal car park is ten metres away, with restaurants, supermarkets and car, scooter and bike rentals all within a short stroll.',
      ],
      el: [
        'Από το καθιστικό βγαίνετε σε μια αυλή 150 τ.μ., σκιασμένη από δέντρα και γεμάτη παλιά πιθάρια, και συνεχίζετε μέχρι την άμμο των Αλίντων, την ομορφότερη παραλία του νησιού. Απέναντι, το Κάστρο της Παναγίας αγναντεύει την Αγία Μαρίνα.',
        'Μέσα, οι παραδοσιακοί πέτρινοι τοίχοι και τα ξύλινα ταβάνια συναντούν ολόλευκα λινά. Τρία υπνοδωμάτια, το ένα με καναπέ που γίνεται διπλό κρεβάτι, φιλοξενούν έως οκτώ άτομα. Το καθιστικό των 50 τ.μ. έχει τρεις γωνιές καθίσματος και ανεπανάληπτη θέα.',
        'Δίπλα, μια καφετέρια-snack bar σερβίρει καφέ, ποτά και φαγητό στην αυλή σας. Δωρεάν δημοτικό parking στα δέκα μέτρα, και εστιατόρια, supermarket και ενοικιάσεις αυτοκινήτων, μηχανών και ποδηλάτων σε απόσταση λίγων βημάτων.',
      ],
      tr: [
        'Oturma odasından ağaçların gölgelediği, eski toprak küplerle süslü 150 m²’lik bir terasa çıkın ve adanın en güzel plajı Alinda’nın kumuna varana kadar yürüyün. Koyun karşısında Panagia Kalesi, Agia Marina’yı izler.',
        'İçeride geleneksel taş duvarlar ve ahşap tavanlar bembeyaz çarşaflarla buluşur. Biri çift kişilik yatağa dönüşen kanepeli üç yatak odası sekiz misafire kadar konaklama sunar. 50 m²’lik salon üç oturma alanına ve unutulmaz bir manzaraya sahiptir.',
        'Hemen yanındaki kafe-snack bar kahve, içecek ve yemekleri terasınıza servis edebilir. Ücretsiz belediye otoparkı on metre ötede; restoranlar, marketler ve araba, scooter, bisiklet kiralama birkaç adım uzaklıkta.',
      ],
    },
    highlights: {
      en: [
        { title: 'On the beach', text: 'The terrace ends directly on Alinda beach.' },
        { title: '150 m² terrace', text: 'Shaded seating, swings and traditional amphorae.' },
        { title: 'Castle view', text: 'Across Alinda Bay to the Castle of Panagia.' },
      ],
      el: [
        { title: 'Πάνω στην παραλία', text: 'Η αυλή καταλήγει κατευθείαν στην παραλία των Αλίντων.' },
        { title: 'Αυλή 150 τ.μ.', text: 'Σκιερά καθιστικά, κούνιες και παραδοσιακά πιθάρια.' },
        { title: 'Θέα στο Κάστρο', text: 'Πάνω από τον κόλπο των Αλίντων ως το Κάστρο της Παναγίας.' },
      ],
      tr: [
        { title: 'Plajın üzerinde', text: 'Teras doğrudan Alinda plajına açılır.' },
        { title: '150 m² teras', text: 'Gölgeli oturma alanları, salıncaklar ve geleneksel küpler.' },
        { title: 'Kale manzarası', text: 'Alinda Koyu üzerinden Panagia Kalesi’ne.' },
      ],
    },
    amenities: {
      en: ['Direct beach access', '150 m² private terrace', '3 bedrooms (sleeps 8)', '50 m² sea-view living room', 'Dining table for 8', 'Dishwasher', 'Espresso & filter coffee', 'Air conditioning throughout', 'Wi-Fi & satellite TV', 'Washer & dryer', 'Café service to your terrace', 'Free parking 10 m away'],
      el: ['Απευθείας πρόσβαση στην παραλία', 'Ιδιωτική αυλή 150 τ.μ.', '3 υπνοδωμάτια (έως 8 άτομα)', 'Καθιστικό 50 τ.μ. με θέα', 'Τραπεζαρία για 8', 'Πλυντήριο πιάτων', 'Καφές espresso & φίλτρου', 'Κλιματισμός παντού', 'Wi-Fi & δορυφορική TV', 'Πλυντήριο & στεγνωτήριο', 'Σέρβις καφετέριας στην αυλή', 'Δωρεάν parking στα 10 μ.'],
      tr: ['Doğrudan plaj erişimi', '150 m² özel teras', '3 yatak odası (8 kişilik)', '50 m² deniz manzaralı salon', '8 kişilik yemek masası', 'Bulaşık makinesi', 'Espresso ve filtre kahve', 'Her yerde klima', 'Wi-Fi ve uydu TV', 'Çamaşır ve kurutma makinesi', 'Terasa kafe servisi', '10 m’de ücretsiz otopark'],
    },
    location: {
      en: 'On the seafront of Alinda, the island’s favourite resort, with tavernas, cafés and shops along the water.',
      el: 'Στο παραλιακό μέτωπο των Αλίντων, του πιο αγαπημένου θερέτρου του νησιού, με ταβέρνες, καφέ και καταστήματα δίπλα στο νερό.',
      tr: 'Adanın en sevilen tatil beldesi Alinda’nın sahilinde; su kenarı boyunca tavernalar, kafeler ve dükkanlar.',
    },
    nearby: {
      en: ['Alinda beach: on the doorstep', '5 restaurants & 5 cafés: walking distance', '2 supermarkets nearby'],
      el: ['Παραλία Αλίντων: μπροστά στην πόρτα', '5 εστιατόρια & 5 καφέ: με τα πόδια', '2 supermarket κοντά'],
      tr: ['Alinda plajı: kapınızın önünde', '5 restoran ve 5 kafe: yürüme mesafesinde', 'Yakında 2 market'],
    },
    stats: { sqm: 113, guests: 8, bedrooms: 3, bathrooms: 2, beach: { en: '0 m', el: '0 μ.', tr: '0 m' } },
    profile: 'alinda',
    images: imagesFor('alinda-beach-house'),
    cover: 0,
    hover: 1,
  },
  {
    slug: 'alinda-suite',
    name: { en: 'Alinda Beach Suite', el: 'Σουίτα Αλίντων', tr: 'Alinda Plaj Süiti' },
    area: { en: 'Alinda Bay · Beachfront', el: 'Κόλπος Αλίντων · Πάνω στη θάλασσα', tr: 'Alinda Koyu · Denize sıfır' },
    tagline: {
      en: 'Breakfast under the arches, with the bay of Alinda in front of you.',
      el: 'Πρωινό κάτω από τις καμάρες, με τον κόλπο των Αλίντων μπροστά σας.',
      tr: 'Kemerlerin altında kahvaltı, önünüzde Alinda Koyu.',
    },
    summary: {
      en: 'A 40 m² suite for two adults and up to two children, with a 50 m² private yard opening onto Alinda beach and a magical view across the bay to the Castle.',
      el: 'Σουίτα 40 τ.μ. για δύο ενήλικες και έως δύο παιδιά, με ιδιωτική αυλή 50 τ.μ. που καταλήγει στην παραλία των Αλίντων και μαγική θέα στον κόλπο και το Κάστρο.',
      tr: 'Alinda plajına açılan 50 m² özel bahçeli, koy ve Kale manzaralı, iki yetişkin ve en fazla iki çocuk için 40 m² süit.',
    },
    story: {
      en: [
        'A sunlit suite of 40 m² with its own 50 m² yard that leads straight onto the sand of Alinda. Morning coffee under the yellow arches, a swim before breakfast, and sunsets over the bay with the Castle in the distance.',
        'One bedroom with a high-quality double bed, plus a sofa bed in the living room for the children: ideal for a couple, or two adults with up to two kids. The kitchen has everything you need, from espresso to oven, and the view from the living room is magical.',
        'The café-snack bar next door will happily bring coffee, drinks and food to your yard. Restaurants, supermarkets and rentals are a few steps away, and free parking is just ten metres from the door.',
      ],
      el: [
        'Μια φωτεινή σουίτα 40 τ.μ. με δική της αυλή 50 τ.μ. που οδηγεί κατευθείαν στην άμμο των Αλίντων. Πρωινός καφές κάτω από τις κίτρινες καμάρες, μια βουτιά πριν το πρωινό και ηλιοβασιλέματα στον κόλπο με το Κάστρο στο βάθος.',
        'Ένα υπνοδωμάτιο με κορυφαίας ποιότητας διπλό κρεβάτι και ένας καναπές-κρεβάτι στο καθιστικό για τα παιδιά: ιδανική για ζευγάρι ή για δύο ενήλικες με έως δύο παιδιά. Η κουζίνα έχει ό,τι χρειάζεστε, από μηχανή espresso μέχρι φούρνο, και η θέα από το καθιστικό είναι μαγική.',
        'Η διπλανή καφετέρια-snack bar θα σας σερβίρει καφέ, ποτά και φαγητό στην αυλή σας. Εστιατόρια, supermarket και ενοικιάσεις σε λίγα βήματα, και δωρεάν parking μόλις δέκα μέτρα από την πόρτα.',
      ],
      tr: [
        'Doğrudan Alinda’nın kumuna açılan 50 m²’lik kendi bahçesiyle 40 m²’lik güneşli bir süit. Sarı kemerlerin altında sabah kahvesi, kahvaltıdan önce bir yüzme ve uzakta Kale ile koyda gün batımı.',
        'Birinci sınıf çift kişilik yataklı bir yatak odası ve oturma odasında çocuklar için bir çekyat: bir çift ya da en fazla iki çocuklu iki yetişkin için ideal. Mutfakta espresso makinesinden fırına kadar her şey var; salondan manzara büyüleyici.',
        'Yandaki kafe-snack bar kahve, içecek ve yemekleri bahçenize getirir. Restoranlar, marketler ve kiralama hizmetleri birkaç adım uzakta; ücretsiz otopark kapıdan yalnızca on metre ötede.',
      ],
    },
    highlights: {
      en: [
        { title: 'Private beach yard', text: 'A 50 m² yard that ends on Alinda beach.' },
        { title: 'Under the arches', text: 'Shaded breakfast terrace facing the bay.' },
        { title: 'For couples & families', text: 'Two adults and up to two children.' },
      ],
      el: [
        { title: 'Ιδιωτική αυλή στην παραλία', text: 'Αυλή 50 τ.μ. που καταλήγει στην παραλία των Αλίντων.' },
        { title: 'Κάτω από τις καμάρες', text: 'Σκιερό σημείο για πρωινό με θέα τον κόλπο.' },
        { title: 'Για ζευγάρια & οικογένειες', text: 'Δύο ενήλικες και έως δύο παιδιά.' },
      ],
      tr: [
        { title: 'Plaja açılan özel bahçe', text: 'Alinda plajına açılan 50 m² bahçe.' },
        { title: 'Kemerlerin altında', text: 'Koya bakan gölgeli kahvaltı terası.' },
        { title: 'Çiftler ve aileler için', text: 'İki yetişkin ve en fazla iki çocuk.' },
      ],
    },
    amenities: {
      en: ['Direct beach access', '50 m² private yard', 'Double bedroom', 'Sofa bed for 2 children', 'Fully equipped kitchen', 'Espresso & filter coffee', 'Air conditioning', 'Wi-Fi & satellite TV', 'Washing machine', 'In-room safe', 'Café service to your yard', 'Free parking 10 m away'],
      el: ['Απευθείας πρόσβαση στην παραλία', 'Ιδιωτική αυλή 50 τ.μ.', 'Διπλό υπνοδωμάτιο', 'Καναπές-κρεβάτι για 2 παιδιά', 'Πλήρως εξοπλισμένη κουζίνα', 'Καφές espresso & φίλτρου', 'Κλιματισμός', 'Wi-Fi & δορυφορική TV', 'Πλυντήριο ρούχων', 'Χρηματοκιβώτιο', 'Σέρβις καφετέριας στην αυλή', 'Δωρεάν parking στα 10 μ.'],
      tr: ['Doğrudan plaj erişimi', '50 m² özel bahçe', 'Çift kişilik yatak odası', '2 çocuk için çekyat', 'Tam donanımlı mutfak', 'Espresso ve filtre kahve', 'Klima', 'Wi-Fi ve uydu TV', 'Çamaşır makinesi', 'Kasa', 'Bahçenize kafe servisi', '10 m’de ücretsiz otopark'],
    },
    location: {
      en: 'Right on the waterfront of Alinda Bay, next door to the Alinda Beach House.',
      el: 'Πάνω στο παραλιακό μέτωπο του κόλπου των Αλίντων, δίπλα στο Σπίτι στην Παραλία Αλίντων.',
      tr: 'Alinda Koyu’nun sahilinde, Alinda Plaj Evi’nin hemen yanında.',
    },
    nearby: {
      en: ['Alinda beach: on the doorstep', 'Restaurants & cafés: walking distance', '2 supermarkets nearby'],
      el: ['Παραλία Αλίντων: μπροστά στην πόρτα', 'Εστιατόρια & καφέ: με τα πόδια', '2 supermarket κοντά'],
      tr: ['Alinda plajı: kapınızın önünde', 'Restoranlar ve kafeler: yürüme mesafesinde', 'Yakında 2 market'],
    },
    stats: { sqm: 40, guests: 4, guestsDisplay: '2 + 2', bedrooms: 1, bathrooms: 1, beach: { en: '0 m', el: '0 μ.', tr: '0 m' } },
    profile: 'alinda',
    images: imagesFor('alinda-suite'),
    cover: 0,
    hover: 1,
  },
];

export function getHome(slug: string) {
  return homes.find((h) => h.slug === slug);
}
