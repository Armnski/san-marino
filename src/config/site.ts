import type { OpeningHours, TimeWindow } from '@/lib/opening-hours';

const daily: TimeWindow[] = [
  { open: '11:30', close: '14:30' },
  { open: '17:00', close: '22:30' },
];

const hours: OpeningHours = {
  timezone: 'Europe/Berlin',
  weekly: { mon: daily, tue: daily, wed: daily, thu: daily, fri: daily, sat: daily, sun: daily },
  exceptions: {},
};

export const site = {
  name: 'San Marino',
  address: {
    street: 'Königswinterer Straße 717',
    zip: '53227',
    city: 'Bonn',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Marino+K%C3%B6nigswinterer+Stra%C3%9Fe+717+53227+Bonn',
  },
  phone: { display: '0228 / 44 19 65', href: 'tel:+49228441965' },
  mobile: { display: '0151 / 14 381 381', href: 'tel:+4915114381381' },
  email: 'info@sanmarino-bonn.de',
  domain: 'https://sanmarino-bonn.de',
  hours,
  order: {
    ownShop: 'https://www.sanmarinobonn.com/',
    lieferando: 'https://www.lieferando.de/speisekarte/san-marino-bonn',
    minOrderEur: 15,
    freeDelivery: true,
    deliveryAreas: [] as string[],
  },
  reservation: { googleUrl: '' },
  social: { instagram: '', facebook: '', google: '' },
  features: { italian: false, reviews: false },
  menuPdf: { href: '/downloads/speisekarte-san-marino.pdf', sizeMb: 1.4 },
  legal: { ownerName: '', legalForm: '', vatId: '', responsible: '', hostingProvider: '',
    disputeResolution: '',
    register: '',
    supervisoryAuthority: '',
  },
  highlights: ['550', '601', '504', '455'],
  seats: 90,
  since: 1991,
  priceRange: '€€',
};
