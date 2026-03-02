// ============================================================
// data.js — Roteiro base + hotéis seed + constantes
// Viagem Europa Abril 2026
// ============================================================

const ROTEIRO = [
  {
    id: 'lisboa-ida',
    cidade: 'Lisboa',
    pais: 'Portugal',
    chegada: '2026-04-08',
    partida: '2026-04-09',
    noites: 1,
    status: 'pendente',
    hotelConfirmadoId: null,
    centroLat: 38.7223,
    centroLng: -9.1393,
    pontosTuristicos: [
      { nome: 'Torre de Belém', lat: 38.6916, lng: -9.2160 },
      { nome: 'Mosteiro dos Jerônimos', lat: 38.6978, lng: -9.2068 },
      { nome: 'Alfama / Castelo de S. Jorge', lat: 38.7139, lng: -9.1334 },
      { nome: 'LX Factory', lat: 38.7031, lng: -9.1764 },
      { nome: 'Praça do Comércio', lat: 38.7073, lng: -9.1365 },
    ]
  },
  {
    id: 'madrid',
    cidade: 'Madrid',
    pais: 'Espanha',
    chegada: '2026-04-09',
    partida: '2026-04-12',
    noites: 3,
    status: 'confirmado',
    hotelConfirmadoId: 'hotel-numancia',
    centroLat: 40.4168,
    centroLng: -3.7038,
    pontosTuristicos: [
      { nome: 'Museu do Prado', lat: 40.4138, lng: -3.6921 },
      { nome: 'Palácio Real', lat: 40.4179, lng: -3.7143 },
      { nome: 'Parque del Retiro', lat: 40.4153, lng: -3.6844 },
      { nome: 'Gran Vía', lat: 40.4200, lng: -3.7025 },
      { nome: 'Puerta del Sol', lat: 40.4168, lng: -3.7038 },
      { nome: 'Museu Reina Sofía', lat: 40.4082, lng: -3.6942 },
    ]
  },
  {
    id: 'roma',
    cidade: 'Roma',
    pais: 'Itália',
    chegada: '2026-04-12',
    partida: '2026-04-15',
    noites: 3,
    status: 'confirmado',
    hotelConfirmadoId: 'hotel-beauty-palace',
    centroLat: 41.9028,
    centroLng: 12.4964,
    pontosTuristicos: [
      { nome: 'Coliseu', lat: 41.8902, lng: 12.4922 },
      { nome: 'Vaticano / Basílica São Pedro', lat: 41.9029, lng: 12.4534 },
      { nome: 'Fontana di Trevi', lat: 41.9009, lng: 12.4834 },
      { nome: 'Fórum Romano', lat: 41.8925, lng: 12.4853 },
      { nome: 'Panteão', lat: 41.8986, lng: 12.4769 },
      { nome: 'Piazza Navona', lat: 41.8992, lng: 12.4731 },
    ]
  },
  {
    id: 'florenca',
    cidade: 'Florença',
    pais: 'Itália',
    chegada: '2026-04-15',
    partida: '2026-04-17',
    noites: 2,
    status: 'pendente',
    hotelConfirmadoId: null,
    centroLat: 43.7731,
    centroLng: 11.2560,
    pontosTuristicos: [
      { nome: 'Duomo (Catedral Santa Maria del Fiore)', lat: 43.7731, lng: 11.2560 },
      { nome: 'Galeria Uffizi', lat: 43.7686, lng: 11.2553 },
      { nome: 'Ponte Vecchio', lat: 43.7680, lng: 11.2531 },
      { nome: 'Piazzale Michelangelo', lat: 43.7629, lng: 11.2648 },
      { nome: 'Palazzo Vecchio', lat: 43.7695, lng: 11.2558 },
    ]
  },
  {
    id: 'milao',
    cidade: 'Milão',
    pais: 'Itália',
    chegada: '2026-04-17',
    partida: '2026-04-20',
    noites: 3,
    status: 'pendente',
    hotelConfirmadoId: null,
    centroLat: 45.4641,
    centroLng: 9.1919,
    pontosTuristicos: [
      { nome: 'Duomo di Milano', lat: 45.4641, lng: 9.1919 },
      { nome: 'Última Ceia (Santa Maria delle Grazie)', lat: 45.4659, lng: 9.1706 },
      { nome: 'Castello Sforzesco', lat: 45.4705, lng: 9.1789 },
      { nome: 'Galleria Vittorio Emanuele II', lat: 45.4654, lng: 9.1897 },
      { nome: 'Navigli (canais)', lat: 45.4517, lng: 9.1758 },
    ]
  },
  {
    id: 'lisboa-volta',
    cidade: 'Lisboa (retorno)',
    pais: 'Portugal',
    chegada: '2026-04-19',
    partida: '2026-04-20',
    noites: 1,
    status: 'pendente',
    hotelConfirmadoId: null,
    centroLat: 38.7223,
    centroLng: -9.1393,
    pontosTuristicos: [
      { nome: 'Aeroporto Humberto Delgado', lat: 38.7756, lng: -9.1354 },
      { nome: 'Praça do Comércio', lat: 38.7073, lng: -9.1365 },
    ]
  }
];

// Hotéis confirmados — seed inicial
const HOTEIS_SEED = [
  {
    id: 'hotel-numancia',
    nome: 'Hotel Numancia',
    cidade: 'Madrid',
    cidadeId: 'madrid',
    pais: 'Espanha',
    endereco: 'Calle Numancia, 8, Madrid, Espanha',
    lat: 40.4145,
    lng: -3.7058,
    nota: 8.0,
    numReviews: null,
    precoNoite: 131.33,
    precoTotal: 394.00,
    noites: 3,
    status: 'confirmado',
    bookingRef: '5982852411',
    pin: '6166',
    checkIn: '2026-04-09',
    checkOut: '2026-04-12',
    taxaMunicipal: 0,
    caucao: 250,
    comodidades: {
      banheiroPrive: true,
      cozinha: false,
      wifi: true,
      cafe: false,
      ar: true,
      elevador: true,
      estacionamento: false,
      piscina: false,
      academia: false
    },
    reviews: { positivo: [], negativo: [] },
    notas: 'Caução de €250 cobrada na chegada com cartão. PIN: 6166. Ref: #5982852411',
    dataAdicionado: '2026-03-01'
  },
  {
    id: 'hotel-beauty-palace',
    nome: 'Beauty Palace Hotel',
    cidade: 'Roma',
    cidadeId: 'roma',
    pais: 'Itália',
    endereco: 'Roma, Itália',
    lat: 41.9028,
    lng: 12.4964,
    nota: 8.0,
    numReviews: null,
    precoNoite: 125.10,
    precoTotal: 375.30,
    noites: 3,
    status: 'confirmado',
    bookingRef: '6549088429',
    pin: '4156',
    checkIn: '2026-04-12',
    checkOut: '2026-04-15',
    taxaMunicipal: 45,
    caucao: 0,
    comodidades: {
      banheiroPrive: true,
      cozinha: false,
      wifi: true,
      cafe: false,
      ar: true,
      elevador: false,
      estacionamento: false,
      piscina: false,
      academia: false
    },
    reviews: { positivo: [], negativo: [] },
    notas: 'Taxa municipal de €45 (€15/noite × 3 noites). PIN: 4156. Ref: #6549088429',
    dataAdicionado: '2026-03-01'
  }
];

// Mapeamento de palavras-chave → chave interna de comodidade
const COMODIDADES_MAP = {
  'banheiro privativo': 'banheiroPrive',
  'private bathroom': 'banheiroPrive',
  'bagno privato': 'banheiroPrive',
  'baño privado': 'banheiroPrive',
  'en-suite': 'banheiroPrive',
  'ensuite': 'banheiroPrive',
  'cozinha': 'cozinha',
  'kitchenette': 'cozinha',
  'kitchen': 'cozinha',
  'cucina': 'cozinha',
  'cocina': 'cozinha',
  'wifi': 'wifi',
  'wi-fi': 'wifi',
  'wireless internet': 'wifi',
  'internet access': 'wifi',
  'café da manhã': 'cafe',
  'breakfast': 'cafe',
  'colazione': 'cafe',
  'desayuno': 'cafe',
  'ar-condicionado': 'ar',
  'air conditioning': 'ar',
  'air-conditioning': 'ar',
  'aria condizionata': 'ar',
  'aire acondicionado': 'ar',
  'elevador': 'elevador',
  'elevator': 'elevador',
  'lift': 'elevador',
  'ascensore': 'elevador',
  'ascensor': 'elevador',
  'estacionamento': 'estacionamento',
  'parking': 'estacionamento',
  'parcheggio': 'estacionamento',
  'aparcamiento': 'estacionamento',
  'piscina': 'piscina',
  'swimming pool': 'piscina',
  'pool': 'piscina',
  'academia': 'academia',
  'gym': 'academia',
  'fitness': 'academia',
  'palestra': 'academia',
};

const COMODIDADES_LABELS = {
  banheiroPrive: 'Banheiro Privativo',
  cozinha: 'Cozinha/Kitchenette',
  wifi: 'Wi-Fi',
  cafe: 'Café da Manhã',
  ar: 'Ar-condicionado',
  elevador: 'Elevador',
  estacionamento: 'Estacionamento',
  piscina: 'Piscina',
  academia: 'Academia/Gym'
};

const COMODIDADES_ICONS = {
  banheiroPrive: '🚿',
  cozinha: '🍳',
  wifi: '📶',
  cafe: '☕',
  ar: '❄️',
  elevador: '🛗',
  estacionamento: '🅿️',
  piscina: '🏊',
  academia: '💪'
};

const COMODIDADES_KEYS = Object.keys(COMODIDADES_LABELS);
