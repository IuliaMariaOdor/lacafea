import { SITE } from '../config/site.js';

// ============================================================
//  POLITICA DE CONFIDENȚIALITATE (GDPR, art. 13)
//  Secțiunile despre Google Analytics și Google AdSense apar automat
//  doar când sunt completate în src/config/site.js, ca textul să descrie
//  exact ce face site-ul.
//  Când schimbi ceva aici, actualizează și data de mai jos.
// ============================================================

export const PRIVACY_UPDATED = '14 decembrie 2026';

// Formatul blocurilor: text simplu = paragraf, { h } = subtitlu, { list } = listă cu buline.
export function privacyPolicy() {
  const domain = SITE.url.replace(/^https?:\/\//, '');
  const analytics = Boolean(SITE.analytics.measurementId);
  const ads = Boolean(SITE.adsense.client);
  const usesCookies = analytics || ads;

  return [
    `Ultima actualizare: ${PRIVACY_UPDATED}.`,
    `Această politică explică ce date personale prelucrăm atunci când vizitezi site-ul ${SITE.name} (${domain}), de ce le prelucrăm, cât timp le păstrăm și ce drepturi ai, conform Regulamentului (UE) 2016/679 („GDPR”), Legii nr. 190/2018 și Legii nr. 506/2004.`,

    { h: '1. Cine este operatorul datelor' },
    `Operatorul datelor este ${SITE.owner.name}, persoană fizică, cu adresa ${SITE.owner.address}, România. Ne poți contacta pentru orice întrebare despre datele tale la ${SITE.contactEmail}.`,
    'Nu avem un responsabil cu protecția datelor (DPO), deoarece legea nu ne obligă să desemnăm unul.',

    { h: '2. Ce date prelucrăm, de ce și pe ce temei legal' },

    { h: '2.1. Găzduirea site-ului (date tehnice)' },
    'Când accesezi o pagină, serverul care găzduiește site-ul primește automat date tehnice: adresa IP, tipul de browser și de dispozitiv, pagina accesată, data și ora. Aceste date sunt necesare pentru ca pagina să îți fie afișată și pentru protecția site-ului împotriva atacurilor.',
    'Temei legal: interesul nostru legitim de a funcționa în siguranță (art. 6 alin. (1) lit. f) GDPR). Datele sunt păstrate de furnizorul de găzduire pentru o perioadă scurtă, conform politicilor proprii, și nu le folosim pentru a te identifica.',

    'Fonturile și imaginile sunt găzduite chiar pe site, deci afișarea paginilor nu trimite date către alți furnizori (de exemplu Google Fonts).',

    { h: '2.2. Mesajele pe care ni le trimiți' },
    `Dacă ne scrii la ${SITE.contactEmail}, prelucrăm adresa ta de e-mail, numele (dacă îl menționezi) și conținutul mesajului, ca să îți putem răspunde.`,
    'Temei legal: interesul nostru legitim de a răspunde solicitărilor (art. 6 alin. (1) lit. f) GDPR) sau, pentru cererile privind datele tale, îndeplinirea unei obligații legale (art. 6 alin. (1) lit. c) GDPR). Păstrăm mesajele cel mult 2 ani de la ultima corespondență, apoi le ștergem.',

    { h: '2.3. Alegerea ta privind cookie-urile' },
    `Site-ul salvează în browserul tău (prin „localStorage”) o singură informație: dacă ai acceptat sau ai refuzat cookie-urile${usesCookies ? '' : ', atunci când această opțiune este disponibilă'}. Este necesară ca să nu te întrebăm la fiecare vizită și nu necesită acord (art. 4 alin. (6) din Legea nr. 506/2004). Rămâne salvată până când ștergi datele browserului.`,

    ...(analytics ? [
      { h: '2.4. Statistici de trafic (Google Analytics)' },
      'Folosim Google Analytics 4, furnizat de Google Ireland Limited, ca să aflăm câte persoane citesc site-ul, ce articole sunt cele mai citite și de unde vin vizitatorii (de exemplu, de pe Facebook).',
      'Google Analytics se încarcă NUMAI după ce apeși „Accept” în bannerul de cookie-uri. Dacă refuzi sau nu alegi nimic, nu se încarcă deloc și nu se trimite nicio informație către Google.',
      'Ce se colectează după ce accepți:',
      { list: [
        'un identificator aleatoriu salvat în cookie-urile „_ga” și „_ga_…”, care permite recunoașterea browserului tău la vizitele următoare (expiră după 2 ani);',
        'paginile vizitate, durata vizitei, site-ul de pe care ai venit și distribuirile de articole (Facebook, WhatsApp, copiere link);',
        'tipul de dispozitiv, browserul, sistemul de operare, limba și rezoluția ecranului;',
        'localizarea aproximativă (țara, orașul), dedusă din adresa IP. Google Analytics 4 nu păstrează adresa IP după determinarea localizării.',
      ] },
      'Aceste date nu sunt anonime: nu conțin numele sau e-mailul tău, dar identificatorul din cookie permite recunoașterea aceluiași browser de la o vizită la alta. De aceea sunt date personale (pseudonimizate) și le prelucrăm doar cu acordul tău. Noi vedem doar rapoarte statistice cumulate și nu încercăm să identificăm persoane.',
      'Temei legal: consimțământul tău (art. 6 alin. (1) lit. a) GDPR și art. 4 din Legea nr. 506/2004). Datele detaliate sunt păstrate în Google Analytics 2 luni, după care rămân doar statisticile cumulate.',
      'Îți poți retrage acordul oricând, din linkul „Setări cookie-uri” din subsolul paginii, apăsând „Refuz” (sau „Nu consimt”, în mesajul de consimțământ afișat de Google). Măsurarea se oprește imediat, iar cookie-urile Google Analytics sunt șterse. Retragerea acordului nu afectează prelucrarea făcută înainte de retragere.',
    ] : []),

    ...(ads ? [
      { h: `${analytics ? '2.5' : '2.4'}. Reclame (Google AdSense)` },
      'Site-ul afișează reclame prin Google AdSense, furnizat de Google Ireland Limited. Reclamele sunt marcate cu eticheta „Publicitate”.',
      'Acordul pentru reclame îl dai (sau îl refuzi) în mesajul de consimțământ afișat de Google la prima vizită. Cu acordul tău, Google și partenerii săi folosesc cookie-uri și identificatori ca să afișeze reclame potrivite intereselor tale, pe baza vizitelor tale pe acest site și pe alte site-uri, și ca să măsoare eficiența reclamelor. Dacă nu îți dai acordul, Google poate afișa reclame nepersonalizate, care folosesc doar informații generale, precum pagina citită și localizarea aproximativă.',
      'Pentru reclame, Google acționează ca operator independent. Detalii despre modul în care Google folosește datele: policies.google.com/technologies/partner-sites. Poți dezactiva reclamele personalizate din adssettings.google.com.',
      'Temei legal: consimțământul tău (art. 6 alin. (1) lit. a) GDPR și art. 4 din Legea nr. 506/2004). Îți poți retrage acordul oricând, din „Setări cookie-uri”.',
    ] : []),

    { h: '3. Cui transmitem datele' },
    'Nu vindem și nu închiriem datele tale. Datele ajung doar la furnizorii care ne ajută să funcționăm:',
    { list: [
      'Vercel Inc. (SUA) – găzduirea site-ului;',
      ...(usesCookies ? ['Google Ireland Limited / Google LLC (SUA) – ' + [analytics && 'statistici de trafic', ads && 'reclame'].filter(Boolean).join(', ') + ', doar cu acordul tău;'] : []),
      'Zoho Corporation B.V. (Olanda), furnizorul serviciului nostru de e-mail (Zoho Mail), cu datele stocate în Uniunea Europeană – pentru mesajele trimise la adresa de contact.',
    ] },
    'Putem transmite date autorităților doar dacă legea ne obligă.',

    { h: '4. Transferul datelor în afara Uniunii Europene' },
    `Unii furnizori (${usesCookies ? 'Vercel, Google' : 'Vercel'}) pot prelucra date în Statele Unite. Aceste transferuri se fac în baza Cadrului UE-SUA privind protecția datelor (EU-U.S. Data Privacy Framework), pentru companiile certificate, sau a clauzelor contractuale standard aprobate de Comisia Europeană, care asigură un nivel de protecție echivalent celui din UE.`,

    { h: '5. Drepturile tale' },
    'Conform GDPR, ai următoarele drepturi:',
    { list: [
      'dreptul de acces – să afli dacă prelucrăm date despre tine și să primești o copie a lor;',
      'dreptul la rectificare – să corectăm datele inexacte;',
      'dreptul la ștergere („dreptul de a fi uitat”);',
      'dreptul la restricționarea prelucrării;',
      'dreptul la portabilitatea datelor;',
      'dreptul de opoziție față de prelucrarea bazată pe interes legitim;',
      'dreptul de a-ți retrage oricând consimțământul, fără să afecteze prelucrarea anterioară;',
      'dreptul de a nu face obiectul unei decizii bazate exclusiv pe prelucrare automată. Site-ul nu ia astfel de decizii.',
    ] },
    `Pentru a-ți exercita drepturile, scrie-ne la ${SITE.contactEmail}. Răspundem gratuit, în cel mult o lună de la primirea cererii. Putem să îți cerem informații suplimentare pentru a confirma că cererea vine de la tine.`,
    'Ai și dreptul să depui o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP), B-dul G-ral. Gheorghe Magheru nr. 28-30, sector 1, București, www.dataprotection.ro, anspdcp@dataprotection.ro.',

    { h: '6. Este obligatoriu să ne dai datele?' },
    'Nu. Poți citi site-ul fără să ne dai date în afara celor tehnice, necesare afișării paginilor. Statisticile' + (ads ? ' și reclamele personalizate' : '') + ' funcționează doar dacă accepți cookie-urile, iar refuzul nu îți limitează accesul la articole.',

    { h: '7. Copiii' },
    'Site-ul nu se adresează copiilor sub 16 ani și nu colectăm intenționat date despre ei. Dacă ești părinte și crezi că un copil ne-a trimis date, scrie-ne și le vom șterge.',

    { h: '8. Securitatea datelor' },
    'Site-ul folosește conexiune criptată (HTTPS). Colectăm cât mai puține date și lucrăm doar cu furnizori care oferă garanții de securitate.',

    { h: '9. Modificarea acestei politici' },
    'Putem actualiza această politică atunci când site-ul se schimbă (de exemplu, când adăugăm servicii noi). Data ultimei actualizări este afișată la începutul paginii.',
  ];
}
