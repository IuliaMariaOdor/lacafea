// ============================================================
//  SETĂRILE SITE-ULUI – modifică aici numele, adresa și reclamele
// ============================================================

export const SITE = {
  name: 'La Cafea',
  tagline: 'Lucruri bune de citit, la o cafea',
  description:
    'Articole utile despre fashion, casă și grădină, horoscop, tech, rețete și actualitate.',

  // Adresa finală a site-ului (fără "/" la final). Folosită pentru Facebook, Google și sitemap.
  url: 'https://www.lacafea.com',

  // Cine deține site-ul (obligatoriu conform Legii 365/2002 și GDPR)
  owner: {
    name: 'Iulia Crețu',
    address: 'Armeniș nr. 6, Moșnița Nouă, județul Timiș',
  },

  facebookPage: 'https://www.facebook.com/profile.php?id=61597246509883',
  contactEmail: 'contact@lacafea.com',

  // ---------------- STATISTICI (Google Analytics 4) ----------------
  // Pune aici ID-ul de măsurare din Google Analytics (Admin → Fluxuri de date → web),
  // de forma 'G-XXXXXXXXXX'. Cât timp e gol, nu se trimite nimic.
  analytics: {
    measurementId: 'G-C8FQM9G3NQ',
    trackInDev: false, // true = măsoară și când rulezi site-ul local (pentru teste)
  },

  // Bannerul propriu de acord pentru cookie-uri (GDPR).
  // Când activezi în AdSense mesajul de consimțământ al Google, pune false
  // ca să nu apară două bannere.
  ownCookieBanner: true,

  // ---------------- RECLAME (Google AdSense) ----------------
  // După aprobarea contului AdSense, completează:
  //   client: 'ca-pub-XXXXXXXXXXXXXXXX'
  //   slots:  ID-urile blocurilor de anunțuri create în AdSense
  // Cât timp sunt goale, în modul dev se afișează doar un chenar gri "Spațiu publicitar".
  adsense: {
    client: 'ca-pub-4598485140430994',
    slots: {
      top: '',       // sub meniu, pe toate paginile
      inArticle: '', // în textul articolelor
      sidebar: '',   // coloana din dreapta (desktop)
      feed: '',      // între secțiuni pe prima pagină și în liste
    },
  },

  // După câte paragrafe se inserează automat o reclamă în articol
  adEveryNParagraphs: 4,
};
