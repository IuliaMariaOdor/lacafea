# Ghid rapid: cum folosești site-ul

## Pornire (o singură dată)
1. Instalează Node.js (versiunea 20 sau mai nouă): https://nodejs.org
2. Deschide un terminal în acest folder și rulează: `npm install`
3. Pentru a vedea site-ul pe calculatorul tău: `npm run dev`, apoi deschide http://localhost:5173

## Cum adaugi un articol nou (2 minute)
1. Intră în folderul categoriei: `src/content/<categorie>/`
   (fashion, casa-si-gradina, horoscop, tech, retete, actualitate, monden)
2. Copiază fișierul `ARTICOL-MODEL.md` în acel folder și redenumește-l.
   **Numele fișierului devine adresa articolului**, de ex.
   `src/content/retete/sarmale-in-foi-de-varza.md` → `www.siteul-tau.ro/retete/sarmale-in-foi-de-varza`
   Folosește doar litere mici, fără diacritice, cu cratime între cuvinte.
3. Completează titlul, imaginea și data, apoi scrie textul.
4. Gata. Articolul apare automat pe prima pagină, în categorie, în „Citește și”, în sitemap și cu reclame inserate automat în text.

Pozele: pune-le în `public/images/` (.jpg sau .png, de preferat format 16:9) și scrie în articol
`imagine: /images/numele-pozei.jpg`. Apoi rulează `npm run poze`: poza devine WebP (cam de două ori
mai mică), e micșorată la 1200px lățime, iar articolul e actualizat automat cu `.webp`.
Pentru Facebook și WhatsApp, la build se face automat și o copie JPG de 1200×630 (nu trebuie să faci nimic).
Folosește doar poze proprii sau gratuite de pe Unsplash ori Pexels (nu din Google Images – sunt protejate
de drepturi de autor). Pe Unsplash, evită pozele marcate „Unsplash+” (sunt plătite).
Scrie autorul în rândul `credit_foto: Numele fotografului / Unsplash` – apare sub poza din articol.

Programare: un articol cu data în viitor apare pe site abia în ziua respectivă (după un nou build).
Ascundere: adaugă rândul `ascuns: da` în antet.

Rețete: adaugă în antet rândurile de mai jos, iar sus în articol apare caseta cu timpi și porții
(cele care lipsesc nu se afișează):
```
pregatire: 30 min
gatire: 1 h 15 min
asteptare: 2 h
portii: 6
categorie_reteta: Desert
```
Scrie ingredientele ca listă cu `- ` sub titlul `## Ingrediente`, iar pașii ca listă numerotată
(`1. `) sub un titlu care conține „preparare” (ex. `## Mod de preparare`). Așa Google poate afișa
rețeta cu timpi și poză în rezultatele căutării.

## Formatarea textului
| Scrii                      | Obții                     |
|----------------------------|---------------------------|
| rând gol                   | paragraf nou              |
| `## Subtitlu`              | subtitlu                  |
| `- element`                | listă cu buline           |
| `1. pas`                   | listă numerotată          |
| `> sfat`                   | chenar evidențiat         |
| `**cuvânt**`               | text îngroșat             |
| `[text](/horoscop/articol)` | link către alt articol de pe site |
| `[text](https://...)`      | link către alt site (se deschide în filă nouă) |

Adresa unui articol de pe site e `/categorie/numele-fisierului`, fără `.md`, de exemplu
`[horoscopul săptămânii](/horoscop/horoscop-14-20-decembrie-2026)`.

## Setări generale
Totul se modifică în `src/config/site.js` (nume, adresă, Facebook, e-mail, reclame)
și `src/config/categories.js` (categorii, culori, descrieri).

## Reclame (Google AdSense)
Spațiile pentru reclame sunt deja puse: sub meniu, în textul articolelor (automat la fiecare 4 paragrafe),
în coloana din dreapta pe desktop și între secțiuni pe prima pagină.
1. Publică site-ul pe domeniul tău și scrie 20–30 de articole originale.
2. Cere aprobare pe https://adsense.google.com
3. După aprobare, completează `client` și `slots` în `src/config/site.js`.
4. Completează ID-ul tău în `public/ads.txt`.
5. În AdSense → „Confidențialitate și mesaje”, activează mesajul de consimțământ GDPR (obligatoriu în UE).

## Publicare online
`npm run build` creează folderul `dist/` – acesta este site-ul gata de urcat.
Varianta cea mai simplă și gratuită: Netlify sau Vercel (conectezi folderul / repository-ul și setezi comanda `npm run build`, folderul `dist`).
La build se generează automat câte o pagină pentru fiecare articol (pentru ca link-urile distribuite pe Facebook să apară cu poză și titlu), plus `sitemap.xml` pentru Google.

## Statistici (Google Analytics 4)
1. Intră pe https://analytics.google.com → creează o proprietate → Flux de date „Web” cu adresa site-ului.
2. Copiază ID-ul de măsurare (`G-XXXXXXXXXX`) în `src/config/site.js` → `analytics.measurementId`.
3. Rulează `npm run build` și urcă din nou site-ul.

Ce se măsoară automat: fiecare pagină vizitată (inclusiv navigarea între articole)
și fiecare distribuire (eveniment `share`, cu metoda: facebook / whatsapp / copy_link).
Cele mai citite articole: Rapoarte → Implicare → Pagini și ecrane.
Câți vin de pe Facebook: Rapoarte → Achiziție → Achiziția traficului.

Cookie-uri (GDPR): vizitatorii văd un banner Accept / Refuz. Până acceptă, Google Analytics
nu se încarcă deloc și nu primește nimic. Alegerea se poate schimba din footer („Setări cookie-uri”);
la „Refuz” măsurarea se oprește și cookie-urile _ga se șterg.
În Google Analytics, la Admin → Colectarea datelor → Păstrarea datelor, lasă perioada de 2 luni
(așa scrie în Politica de confidențialitate). Dacă o schimbi, modifică și textul din
`src/pages/privacyPolicy.js`.
Când activezi mesajul de consimțământ din AdSense, pune `ownCookieBanner: false` în `site.js`.

Sfat Facebook: la link-urile postate pe pagina de Facebook adaugă la final
`?utm_source=facebook&utm_medium=social&utm_campaign=pagina`
ca să vezi exact câte vizite aduce fiecare postare.
