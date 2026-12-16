// Categoriile site-ului. "slug" = numele folderului din src/content și adresa din URL.
export const CATEGORIES = [
  {
    slug: 'actualitate',
    name: 'Actualitate',
    color: '#1565c0',
    description: 'Ce trebuie să știi azi: ghiduri practice, sfaturi și informații utile.',
  },
  {
    slug: 'fashion',
    name: 'Fashion',
    color: '#c2185b',
    description: 'Tendințe, ținute și idei de stil pentru fiecare zi și fiecare buget.',
  },
  {
    slug: 'casa-si-gradina',
    name: 'Casă și grădină',
    color: '#2e7d32',
    description: 'Idei de amenajare, curățenie, plante și trucuri pentru o casă frumoasă.',
  },
  {
    slug: 'horoscop',
    name: 'Horoscop',
    color: '#6a1b9a',
    description: 'Horoscopul zilei și al săptămânii, compatibilități și curiozități despre zodii.',
  },
  {
    slug: 'tech',
    name: 'Tech',
    color: '#00838f',
    description: 'Telefoane, aplicații, trucuri și securitate online, explicate simplu.',
  },
  {
    slug: 'retete',
    name: 'Rețete',
    color: '#e65100',
    description: 'Rețete gustoase, testate și ușor de făcut acasă, pas cu pas.',
  },
  {
    slug: 'monden',
    name: 'Monden',
    color: '#c62828',
    description: 'Vedete, emisiuni TV și povești din showbiz, pe scurt și cu sursele la vedere.',
  },
];

export const getCategory = (slug) => CATEGORIES.find((c) => c.slug === slug);
