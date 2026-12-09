import type { Locale } from '../i18n/ui';

type Item = { title: string; text: string };

export const reach: Record<Locale, Item[]> = {
  en: [
    { title: 'By air', text: 'Leros airport has daily flights to and from Athens and Rhodes.' },
    { title: 'By sea', text: 'Two ports, Lakki and Agia Marina, connect Leros with Piraeus, the Cyclades, the Dodecanese, Samos and Turkey.' },
    { title: 'By yacht', text: 'Two marinas and three winter boatyards, among the largest in the Aegean. Lakki is one of the safest natural harbours in the Eastern Mediterranean.' },
  ],
  el: [
    { title: 'Αεροπορικώς', text: 'Το αεροδρόμιο της Λέρου έχει καθημερινές πτήσεις από και προς Αθήνα και Ρόδο.' },
    { title: 'Ακτοπλοϊκώς', text: 'Δύο λιμάνια, το Λακκί και η Αγία Μαρίνα, συνδέουν τη Λέρο με Πειραιά, Κυκλάδες, Δωδεκάνησα, Σάμο και Τουρκία.' },
    { title: 'Με σκάφος', text: 'Δύο μαρίνες και τρεις χώροι διαχείμασης σκαφών, από τους μεγαλύτερους του Αιγαίου. Το Λακκί είναι από τα ασφαλέστερα φυσικά λιμάνια της ανατολικής Μεσογείου.' },
  ],
  tr: [
    { title: 'Havayoluyla', text: 'Leros havalimanından Atina ve Rodos’a her gün uçuş vardır.' },
    { title: 'Denizyoluyla', text: 'Lakki ve Agia Marina limanları Leros’u Pire, Kiklad Adaları, Onikiadalar, Sisam ve Türkiye’ye bağlar.' },
    { title: 'Yatla', text: 'Ege’nin en büyükleri arasında iki marina ve üç kışlık tekne çekek alanı. Lakki, Doğu Akdeniz’in en güvenli doğal limanlarından biridir.' },
  ],
};

export const sights: Record<Locale, Item[]> = {
  en: [
    { title: 'Castle of Panagia', text: 'The Byzantine castle crowning the island, with sweeping views across the island and the sea.' },
    { title: 'War Museum', text: 'Set inside a Second World War tunnel, telling the story of the Battle of Leros.' },
    { title: 'Historic trails', text: 'Hiking routes across the island, leading to WWII fortifications and hidden viewpoints.' },
    { title: 'Folklore Museum', text: 'Island traditions, costumes and everyday life of old Leros.' },
    { title: 'Archaeological Museum', text: 'Finds from the island’s ancient past.' },
    { title: 'Beaches & harbours', text: 'Quiet coves, fishing harbours and boat trips to the islets around Leros.' },
  ],
  el: [
    { title: 'Κάστρο της Παναγίας', text: 'Το βυζαντινό κάστρο που στεφανώνει το νησί, με πανοραμική θέα σε όλο το νησί και τη θάλασσα.' },
    { title: 'Πολεμικό Μουσείο', text: 'Μέσα σε τούνελ του Β΄ Παγκοσμίου Πολέμου, αφηγείται την ιστορία της Μάχης της Λέρου.' },
    { title: 'Ιστορικές διαδρομές', text: 'Πεζοπορικά μονοπάτια σε όλο το νησί που καταλήγουν σε οχυρωματικά έργα και κρυφές θέες.' },
    { title: 'Λαογραφικό Μουσείο', text: 'Παραδόσεις, φορεσιές και η καθημερινή ζωή της παλιάς Λέρου.' },
    { title: 'Αρχαιολογικό Μουσείο', text: 'Ευρήματα από το αρχαίο παρελθόν του νησιού.' },
    { title: 'Παραλίες & λιμανάκια', text: 'Ήσυχοι όρμοι, ψαρολίμανα και εκδρομές με σκάφος στις νησίδες γύρω από τη Λέρο.' },
  ],
  tr: [
    { title: 'Panagia Kalesi', text: 'Adanın tepesindeki Bizans kalesi; adayı ve denizi kucaklayan panoramik manzaralı.' },
    { title: 'Savaş Müzesi', text: 'İkinci Dünya Savaşı’ndan kalma bir tünelin içinde, Leros Muharebesi’nin hikâyesini anlatır.' },
    { title: 'Tarihi patikalar', text: 'Adanın dört bir yanında, İkinci Dünya Savaşı tahkimatlarına ve gizli manzaralara uzanan yürüyüş rotaları.' },
    { title: 'Folklor Müzesi', text: 'Eski Leros’un gelenekleri, kıyafetleri ve gündelik yaşamı.' },
    { title: 'Arkeoloji Müzesi', text: 'Adanın antik geçmişinden buluntular.' },
    { title: 'Plajlar ve limanlar', text: 'Sakin koylar, balıkçı limanları ve Leros çevresindeki adacıklara tekne turları.' },
  ],
};
