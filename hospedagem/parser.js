// ============================================================
// parser.js — Extrai dados de hotéis de HTML do Booking.com
// ============================================================

function parseBookingHTML(html) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');

  const result = {
    nome: null,
    endereco: null,
    nota: null,
    numReviews: null,
    precoTotal: null,
    precoNoite: null,
    noites: null,
    lat: null,
    lng: null,
    comodidades: {},
    reviews: { positivo: [], negativo: [] },
    categorias: {}
  };

  // --- NOME ---
  const nomeSelectors = [
    'h2.pp-header__title',
    '[data-testid="title"]',
    '[itemprop="name"]',
    'h1.hotel_name',
    '#hp_hotel_name',
    '.hp__hotel-name',
    'h1[class*="hotel"]',
    'h2[class*="title"]',
  ];
  for (const sel of nomeSelectors) {
    const el = doc.querySelector(sel);
    if (el && el.textContent.trim()) {
      result.nome = el.textContent.trim().replace(/\s+/g, ' ');
      break;
    }
  }

  // --- ENDEREÇO ---
  const endSelectors = [
    '.hp_address_subtitle',
    '[data-testid="address"]',
    '[itemprop="streetAddress"]',
    '.hotel_address',
    'span[data-node_tt_id="location_score"]',
    '[class*="address"]',
  ];
  for (const sel of endSelectors) {
    const el = doc.querySelector(sel);
    if (el && el.textContent.trim()) {
      result.endereco = el.textContent.trim().replace(/\s+/g, ' ');
      break;
    }
  }

  // --- NOTA ---
  const notaSelectors = [
    '.bui-review-score__badge',
    '[data-testid="review-score-badge"]',
    '[class*="Score"][class*="badge"]',
    '.review-score-badge',
    '[class*="reviewScore"] [class*="badge"]',
  ];
  for (const sel of notaSelectors) {
    const el = doc.querySelector(sel);
    if (el) {
      const val = parseFloat(el.textContent.trim().replace(',', '.'));
      if (!isNaN(val) && val > 0) { result.nota = val; break; }
    }
  }

  // --- NÚMERO DE REVIEWS ---
  const reviewCountSelectors = [
    '.bui-review-score__text',
    '[data-testid="review-score-word"]',
    '[class*="review"][class*="count"]',
    '[class*="Score"] [class*="count"]',
  ];
  for (const sel of reviewCountSelectors) {
    const el = doc.querySelector(sel);
    if (el) {
      const m = el.textContent.match(/[\d.,]+/);
      if (m) {
        result.numReviews = parseInt(m[0].replace(/[.,]/g, ''));
        break;
      }
    }
  }

  // --- PREÇO ---
  const precoSelectors = [
    '[data-testid="price-for-x-nights"]',
    '.hprt-lp-price .prco-valign__middle-helper',
    '.totalPrice',
    '[class*="totalPrice"]',
    '[class*="price"][class*="total"]',
    '.prco-inline-block-maker-helper',
  ];
  for (const sel of precoSelectors) {
    const el = doc.querySelector(sel);
    if (el) {
      const text = el.textContent.replace(/[€$£R\s]/g, '').trim();
      const m = text.match(/[\d]+[.,]?[\d]*/);
      if (m) {
        const val = parseFloat(m[0].replace(',', '.'));
        if (val > 0) { result.precoTotal = val; break; }
      }
    }
  }

  // --- NOITES ---
  const bodyText = doc.body ? doc.body.textContent : html;
  const noitesRegex = /(\d+)\s*(?:noites?|nights?|notti|noches?)/i;
  const noitesMatch = bodyText.match(noitesRegex);
  if (noitesMatch) {
    result.noites = parseInt(noitesMatch[1]);
    if (result.precoTotal && result.noites > 0) {
      result.precoNoite = Math.round((result.precoTotal / result.noites) * 100) / 100;
    }
  }

  // --- COORDENADAS (regex no HTML bruto) ---
  const coordPatterns = [
    /"latitude"\s*:\s*([-\d.]+)\s*,\s*"longitude"\s*:\s*([-\d.]+)/,
    /hotel_latitude["']?\s*[=:]\s*([-\d.]+)[\s\S]{0,100}hotel_longitude["']?\s*[=:]\s*([-\d.]+)/,
    /b_latitude["']?\s*:\s*([-\d.]+)[\s\S]{0,50}b_longitude["']?\s*:\s*([-\d.]+)/,
    /"lat"\s*:\s*([-\d.]+)\s*,\s*"(?:lon|lng|long)"\s*:\s*([-\d.]+)/,
    /latitude['":\s]+([-\d.]+)[\s\S]{0,100}longitude['":\s]+([-\d.]+)/,
  ];
  for (const pattern of coordPatterns) {
    const m = html.match(pattern);
    if (m) {
      const lat = parseFloat(m[1]);
      const lng = parseFloat(m[2]);
      if (!isNaN(lat) && !isNaN(lng) && Math.abs(lat) < 90 && Math.abs(lng) < 180 && lat !== 0) {
        result.lat = lat;
        result.lng = lng;
        break;
      }
    }
  }

  // --- COMODIDADES ---
  const facilitiesSelectors = [
    '[class*="facilitie"] li',
    '[class*="amenitie"] li',
    '.hotel_facilities li',
    '[data-testid="facility-item"] span',
    '[data-testid="facility"] span',
    '.bui-list__item span',
    '.facilities-list li',
    '[class*="RoomFacilities"] li',
    '.hprt-facilities-block li',
    '[class*="hp-room-facilities"] li',
    '[class*="amenity"]',
  ];

  const comodidadesEncontradas = {};
  let foundBySelector = false;

  for (const sel of facilitiesSelectors) {
    const els = doc.querySelectorAll(sel);
    if (els.length > 0) {
      els.forEach(el => {
        const text = el.textContent.trim().toLowerCase();
        for (const [keyword, key] of Object.entries(COMODIDADES_MAP)) {
          if (text.includes(keyword)) comodidadesEncontradas[key] = true;
        }
      });
      if (Object.keys(comodidadesEncontradas).length > 0) {
        foundBySelector = true;
        break;
      }
    }
  }

  // Fallback: busca no texto completo
  if (!foundBySelector) {
    const fullText = bodyText.toLowerCase();
    for (const [keyword, key] of Object.entries(COMODIDADES_MAP)) {
      if (fullText.includes(keyword)) comodidadesEncontradas[key] = true;
    }
  }

  // Normaliza: garante que todas as chaves existam
  COMODIDADES_KEYS.forEach(k => {
    result.comodidades[k] = comodidadesEncontradas[k] || false;
  });

  // --- REVIEWS TEXTUAIS ---
  const posSelectors = [
    '.c-review-block__positive p',
    '[data-testid="review-positive-text"]',
    '[class*="positive"] p',
  ];
  const negSelectors = [
    '.c-review-block__negative p',
    '[data-testid="review-negative-text"]',
    '[class*="negative"] p',
  ];

  for (const sel of posSelectors) {
    const els = doc.querySelectorAll(sel);
    if (els.length > 0) {
      els.forEach((el, i) => { if (i < 5) result.reviews.positivo.push(el.textContent.trim()); });
      break;
    }
  }
  for (const sel of negSelectors) {
    const els = doc.querySelectorAll(sel);
    if (els.length > 0) {
      els.forEach((el, i) => { if (i < 5) result.reviews.negativo.push(el.textContent.trim()); });
      break;
    }
  }

  // --- CATEGORIAS DE NOTA ---
  const catSelectors = [
    '[data-testid="review-subscore"]',
    '.review-score-widget__item',
    '[class*="category-bar"]',
  ];
  for (const sel of catSelectors) {
    const els = doc.querySelectorAll(sel);
    if (els.length > 0) {
      els.forEach(el => {
        const label = el.querySelector('[class*="label"], [class*="title"], [class*="category"]');
        const score = el.querySelector('[class*="score"], [class*="value"], [class*="bar"]');
        if (label && score) {
          const val = parseFloat(score.textContent.trim().replace(',', '.'));
          if (!isNaN(val)) result.categorias[label.textContent.trim()] = val;
        }
      });
      if (Object.keys(result.categorias).length > 0) break;
    }
  }

  return result;
}
