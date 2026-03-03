// ============================================================
// parser.js — Extrai dados de hotéis de HTML do Booking.com (pt-br)
// Formato atual: JSON-LD para nome/nota, preços em BRL, "diárias"
// ============================================================

// Converte string de preço BRL ("1.663,20" ou "1663") para número JS
function parseBRL(str) {
  if (!str) return null;
  const clean = str.replace(/R\$\s*/g, '').trim()
    .replace(/\./g, '')   // remove separador de milhar
    .replace(',', '.');   // vírgula decimal → ponto
  const val = parseFloat(clean);
  return isNaN(val) ? null : val;
}

function parseBookingHTML(html) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');

  const result = {
    nome: null,
    endereco: null,
    nota: null,
    numReviews: null,
    precoTotal: null,   // BRL (inclui impostos, conforme exibido na página)
    precoNoite: null,   // BRL
    precoTotalEur: null,
    precoNoiteEur: null,
    noites: null,
    lat: null,
    lng: null,
    checkInHora: null,
    checkOutHora: null,
    taxiGratuito: null,
    transporte: null,
    aeroporto: null,
    comodidades: {},
    reviews: { positivo: [], negativo: [] },
    categorias: {},
    url: null,
    fotos: [],
    cancelamento: { tipo: '', dataLimite: null, descricao: '' },
    camas: { casal: null, solteiro: null, sofa: null, descricao: '' },
    tamanhoM2: null,
    recepcao24h: null,
    checkInInfo: '',
    idiomasStaff: '',
    segurancaBairro: { nota: null, descricao: '' },
    transporteProxCidade: { modo: '', info: '', estacaoKm: null },
  };

  // ── NOME ──────────────────────────────────────────────────
  // 1. Twitter title meta (mais limpo: "Hostal Arrate, Madri, Espanha")
  const twitterTitle = doc.querySelector('meta[name="twitter:title"]');
  if (twitterTitle) {
    result.nome = twitterTitle.getAttribute('content')
      .replace(/^[★✩\s]+/, '').split(',')[0].trim();
  }

  // 2. OG title
  if (!result.nome) {
    const ogTitle = doc.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      result.nome = ogTitle.getAttribute('content')
        .replace(/^[★✩\s]+/, '').split(',')[0].trim();
    }
  }

  // 3. JSON-LD: "name" : "Hostal Arrate"
  if (!result.nome) {
    const m = html.match(/"name"\s*:\s*"([^"]{3,100})"\s*\n\s*\}/);
    if (m) result.nome = m[1].trim();
  }

  // 4. Title tag: "Hostal Arrate, Madri (preços…)"
  if (!result.nome) {
    const title = doc.querySelector('title');
    if (title) result.nome = title.textContent.split(',')[0].replace(/[★✩]/g, '').trim();
  }

  // 5. Seletores clássicos (UI antiga)
  if (!result.nome) {
    for (const sel of [
      'h2.pp-header__title', '[data-testid="title"]',
      '[itemprop="name"]', '#hp_hotel_name', '.hp__hotel-name',
    ]) {
      const el = doc.querySelector(sel);
      if (el?.textContent.trim()) { result.nome = el.textContent.trim().replace(/\s+/g, ' '); break; }
    }
  }

  // ── ENDEREÇO ──────────────────────────────────────────────
  // 1. JSON: "formattedAddress":"Gaztambide, 61 , Chamberí, 28015 Madri, Espanha"
  const addrMatch = html.match(/"formattedAddress"\s*:\s*"([^"]+)"/);
  if (addrMatch) result.endereco = addrMatch[1];

  // 2. Seletores clássicos
  if (!result.endereco) {
    for (const sel of [
      '.hp_address_subtitle', '[data-testid="address"]',
      '[itemprop="streetAddress"]', '.hotel_address',
    ]) {
      const el = doc.querySelector(sel);
      if (el?.textContent.trim()) { result.endereco = el.textContent.trim().replace(/\s+/g, ' '); break; }
    }
  }

  // ── NOTA ──────────────────────────────────────────────────
  // 1. JSON-LD: "ratingValue" : 8.0
  const ratingMatch = html.match(/"ratingValue"\s*:\s*([\d.]+)/);
  if (ratingMatch) result.nota = parseFloat(ratingMatch[1]);

  // 2. itemprop
  if (!result.nota) {
    const el = doc.querySelector('[itemprop="ratingValue"]');
    if (el) {
      const v = parseFloat((el.getAttribute('content') || el.textContent).replace(',', '.'));
      if (!isNaN(v) && v > 0) result.nota = v;
    }
  }

  // 3. Seletores clássicos (nota como texto numérico)
  if (!result.nota) {
    for (const sel of [
      '.bui-review-score__badge', '[data-testid="review-score-badge"]',
      '[class*="reviewScore"] [class*="badge"]', '[class*="Score"][class*="badge"]',
    ]) {
      const el = doc.querySelector(sel);
      if (el) {
        const v = parseFloat(el.textContent.trim().replace(',', '.'));
        if (!isNaN(v) && v > 0) { result.nota = v; break; }
      }
    }
  }

  // ── NÚMERO DE REVIEWS ─────────────────────────────────────
  // 1. Texto "Avaliações de hóspedes (2.399)" — formato pt-br com ponto de milhar
  const revCountMatch = html.match(/[Aa]valia[çc][õo]es\s+de\s+h[oó]spedes\s*\(([0-9.]+)\)/);
  if (revCountMatch) {
    result.numReviews = parseInt(revCountMatch[1].replace(/\./g, ''));
  }

  // 2. itemprop reviewCount
  if (!result.numReviews) {
    const el = doc.querySelector('[itemprop="reviewCount"]');
    if (el) result.numReviews = parseInt(el.textContent.replace(/\D/g, ''));
  }

  // 3. Outros padrões de texto
  if (!result.numReviews) {
    const m = html.match(/(\d[\d.]+)\s*(?:avalia[çc][oõ]es|coment[áa]rios|reviews)/i);
    if (m) result.numReviews = parseInt(m[1].replace(/\./g, ''));
  }

  // ── PREÇO TOTAL (BRL) ─────────────────────────────────────
  // Estratégia 1: "Total R$ 1.663,20" no bloco totalPrice (inclui impostos)
  const totalTextMatch = html.match(/Total\s*<[^>]+>\s*R\$\s*([\d.,]+)|Total\s+R\$\s*([\d.,]+)/);
  if (totalTextMatch) {
    result.precoTotal = parseBRL(totalTextMatch[1] || totalTextMatch[2]);
  }

  // Estratégia 2: bui-price-display__value > prco-valign-middle-helper
  if (!result.precoTotal) {
    const el = doc.querySelector(
      '.bui-price-display__value .prco-valign-middle-helper, ' +
      '.bui-price-display__value .prco-valign__middle-helper'
    );
    if (el) result.precoTotal = parseBRL(el.textContent);
  }

  // Estratégia 3: prco-valign__middle-helper (UI mais antiga)
  if (!result.precoTotal) {
    const el = doc.querySelector('.prco-valign__middle-helper, .prco-valign-middle-helper');
    if (el) result.precoTotal = parseBRL(el.textContent);
  }

  // Estratégia 4: totalPrice célula da tabela
  if (!result.precoTotal) {
    const el = doc.querySelector('.totalPrice');
    if (el) {
      const m = el.textContent.match(/R\$\s*([\d.]+(?:,\d{2})?)/);
      if (m) result.precoTotal = parseBRL(m[1]);
    }
  }

  // Estratégia 5: regex no HTML bruto — pega o maior valor de preço BRL encontrado
  if (!result.precoTotal) {
    const allPrices = [...html.matchAll(/R\$\s*([\d.]+(?:,\d{2})?)/g)]
      .map(m => parseBRL(m[1]))
      .filter(v => v && v > 50 && v < 500000);
    if (allPrices.length) result.precoTotal = Math.min(...allPrices); // menor = mais provável o real
  }

  // ── NOITES ────────────────────────────────────────────────
  const bodyText = doc.body?.textContent || html;
  // "2 diárias" (pt-br) ou "2 noites" ou "2 nights" etc.
  const noitesMatch = bodyText.match(/(\d+)\s*(?:diária[s]?|noite[s]?|nights?|notti|noche[s]?)/i);
  if (noitesMatch) {
    result.noites = parseInt(noitesMatch[1]);
    if (result.precoTotal && result.noites > 0) {
      result.precoNoite = Math.round((result.precoTotal / result.noites) * 100) / 100;
    }
  }

  // ── COORDENADAS ───────────────────────────────────────────
  // 1. data-atlas-latlng="40.415,-3.709" (mais confiável — link do mapa no header)
  const atlasEl = doc.querySelector('[data-atlas-latlng]');
  if (atlasEl) {
    const parts = atlasEl.getAttribute('data-atlas-latlng').split(',');
    if (parts.length >= 2) {
      const lat = parseFloat(parts[0]), lng = parseFloat(parts[1]);
      if (!isNaN(lat) && !isNaN(lng)) { result.lat = lat; result.lng = lng; }
    }
  }
  // 2. Regex no HTML bruto (fallback)
  if (!result.lat) {
    const coordPatterns = [
      /"latitude"\s*:\s*([-\d.]+)\s*,\s*"longitude"\s*:\s*([-\d.]+)/,
      /hotel_latitude["']?\s*[=:]\s*([-\d.]+)[\s\S]{0,100}hotel_longitude["']?\s*[=:]\s*([-\d.]+)/,
      /b_latitude["']?\s*:\s*([-\d.]+)[\s\S]{0,50}b_longitude["']?\s*:\s*([-\d.]+)/,
      /"lat"\s*:\s*([-\d.]+)\s*,\s*"(?:lon|lng|long)"\s*:\s*([-\d.]+)/,
    ];
    for (const pattern of coordPatterns) {
      const m = html.match(pattern);
      if (m) {
        const lat = parseFloat(m[1]), lng = parseFloat(m[2]);
        if (!isNaN(lat) && !isNaN(lng) && Math.abs(lat) < 90 && Math.abs(lng) < 180 && lat !== 0) {
          result.lat = lat; result.lng = lng; break;
        }
      }
    }
  }

  // ── URL ───────────────────────────────────────────────────
  const ogUrl = doc.querySelector('meta[property="og:url"]');
  if (ogUrl) result.url = ogUrl.getAttribute('content');
  if (!result.url) {
    const twUrl = doc.querySelector('meta[name="twitter:url"]');
    if (twUrl) result.url = twUrl.getAttribute('content');
  }

  // ── FOTOS ──────────────────────────────────────────────────
  // 1. og:image (foto principal da propriedade)
  const ogImg = doc.querySelector('meta[property="og:image"]');
  if (ogImg) { const src = ogImg.getAttribute('content'); if (src) result.fotos.push(src); }

  // 2. JSON-LD "image" array — schema.org Hotel
  for (const match of html.matchAll(/"image"\s*:\s*\[([\s\S]*?)\]/g)) {
    for (const m of match[1].matchAll(/"(https:\/\/[^"]+\.(?:jpg|jpeg|webp|png)[^"]*)"/g)) {
      const url = m[1].replace(/&amp;/gi, '&');
      if (!result.fotos.includes(url)) result.fotos.push(url);
    }
    if (result.fotos.length >= 12) break;
  }

  // 3. bstatic.com CDN — captura URL completa incluindo ?k=... (necessário para o servidor)
  if (result.fotos.length < 5) {
    const seen = new Set(result.fotos);
    // [^"'\s<>]+ captura tudo até aspas/espaço/tag, incluindo a query string ?k=...&o=...
    const bsPat = /https:\/\/cf\.bstatic\.com\/xdata\/images\/(?:hotel|property)\/[^"'\s<>]+/g;
    for (const m of html.matchAll(bsPat)) {
      // Decodifica entidades HTML (&amp; → &) que aparecem no HTML bruto
      const url = m[0].replace(/&amp;/gi, '&');
      if (!seen.has(url)) { seen.add(url); result.fotos.push(url); }
      if (result.fotos.length >= 12) break;
    }
  }

  // 4. Qualquer img src com bstatic (fallback)
  if (result.fotos.length < 3) {
    const seen = new Set(result.fotos);
    for (const el of doc.querySelectorAll('img[src*="bstatic.com"], img[data-src*="bstatic.com"]')) {
      const src = el.getAttribute('data-src') || el.getAttribute('src');
      if (src && !seen.has(src)) { seen.add(src); result.fotos.push(src); }
      if (result.fotos.length >= 12) break;
    }
  }

  result.fotos = [...new Set(result.fotos)].slice(0, 12);

  // ── PREÇO EM EUR ───────────────────────────────────────────
  // JSON-LD "price" (pode ser EUR dependendo do locale do HTML)
  const jsonPriceMatch = html.match(/"price"\s*:\s*"?([\d]+(?:[.,]\d{1,2})?)"/);
  if (jsonPriceMatch) {
    const p = parseFloat(jsonPriceMatch[1].replace(',', '.'));
    if (p > 10 && p < 20000) result.precoTotalEur = p;
  }
  // Padrão explícito "€ 394" ou "€394" com contexto de total/hospedagem
  if (!result.precoTotalEur) {
    const eurMatch = html.match(/(?:Total|total do alojamento|hospedagem)[^<]{0,60}?€\s*([\d.,]+)/i)
      || html.match(/€\s*([\d.,]+)\s*(?:total|pela estadia|por\s+(?:a\s+)?estadia)/i);
    if (eurMatch) {
      const v = parseFloat(eurMatch[1].replace(/\./g, '').replace(',', '.'));
      if (v > 10 && v < 20000) result.precoTotalEur = v;
    }
  }
  // Preço/noite em EUR: "€ 131 por noite"
  if (!result.precoNoiteEur) {
    const eurNoiteMatch = html.match(/€\s*([\d.,]+)\s*(?:\/\s*noite|por\s+noite|\/\s*night|per\s+night)/i);
    if (eurNoiteMatch) {
      const v = parseFloat(eurNoiteMatch[1].replace(/\./g, '').replace(',', '.'));
      if (v > 5 && v < 5000) result.precoNoiteEur = v;
    }
  }
  // Derivar preço/noite de total/noites
  if (result.precoTotalEur && !result.precoNoiteEur && result.noites > 0) {
    result.precoNoiteEur = Math.round((result.precoTotalEur / result.noites) * 100) / 100;
  }

  // ── HORÁRIOS CHECK-IN / CHECK-OUT ─────────────────────────
  // Padrão: "Check-in: 14:00 – 23:00" ou "From 15:00" em regras da casa
  const ciMatch = html.match(/[Cc]heck[-\s]?in[^<]{0,60}?\b(\d{1,2}:\d{2})\b/);
  const coMatch = html.match(/[Cc]heck[-\s]?out[^<]{0,60}?\b(\d{1,2}:\d{2})\b/);
  if (ciMatch) result.checkInHora = ciMatch[1];
  if (coMatch) result.checkOutHora = coMatch[1];

  // ── TÁXI GRATUITO DO AEROPORTO ────────────────────────────
  // 1. Banner promocional (data-testid="promotional-banner-content-title")
  const banner = doc.querySelector('[data-testid="promotional-banner-content-title"]');
  if (banner) {
    const t = banner.textContent.toLowerCase();
    if (t.includes('táxi') || t.includes('taxi') || t.includes('transfer')) {
      result.taxiGratuito = true;
    }
  }
  // 2. Popover lateral de táxi (#tdc_hotel_page_rooms_table_top-popover)
  if (result.taxiGratuito === null) {
    const pop = doc.querySelector('#tdc_hotel_page_rooms_table_top-popover');
    if (pop && /(táxi|taxi|t&aacute;xi)/i.test(pop.innerHTML) && /(grátis|gr&aacute;tis|free)/i.test(pop.innerHTML)) {
      result.taxiGratuito = true;
    }
  }
  // 3. Regex no HTML bruto (entidades HTML e texto plain)
  if (result.taxiGratuito === null) {
    if (/(t[aá]xi|t&aacute;xi)\s+privativ[oa]\s+(gr[aá]tis|gr&aacute;tis)|free\s+(?:private\s+)?taxi/i.test(html)) {
      result.taxiGratuito = true;
    }
  }
  if (result.taxiGratuito === null) result.taxiGratuito = false;

  // ── TRANSPORTE ────────────────────────────────────────────
  // Metro: extrai nome da estação da descrição da propriedade
  const descEl = doc.querySelector('[data-testid="property-description"]') ||
                 doc.querySelector('.hp_desc_main_content') ||
                 doc.querySelector('[class*="PropertyDescription"]');
  const descText = descEl?.textContent || '';

  const metroMatch = descText.match(
    /esta[çc][aã]o\s+de\s+metr[oô]\s+([\wÀ-ú\s]{2,30}?)(?:\s+conecta|\s+fica|\s+é|\s*[,.])/i
  ) || descText.match(/metr[oô]\s+([\wÀ-ú]{3,25})/i);

  if (metroMatch || /(metr[oô]|subway|underground)/i.test(descText + html)) {
    result.transporte = {
      metro: {
        disponivel: true,
        linhas: metroMatch ? metroMatch[1].trim() : '',
        tempoCentro: null,
      },
      onibus: { disponivel: true, info: 'disponível' },
      taxi: { disponivel: true },
    };
  }

  // ── COMODIDADES ───────────────────────────────────────────
  const facilitiesSelectors = [
    '[class*="facilitie"] li', '[class*="amenitie"] li',
    '.hotel_facilities li', '[data-testid="facility-item"] span',
    '[data-testid="facility"] span', '.bui-list__item span',
    '.facilities-list li', '[class*="RoomFacilities"] li',
    '.hprt-facilities-block li', '[class*="hp-room-facilities"] li',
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
      if (Object.keys(comodidadesEncontradas).length > 0) { foundBySelector = true; break; }
    }
  }

  // Fallback: busca no texto completo
  if (!foundBySelector) {
    const fullText = bodyText.toLowerCase();
    for (const [keyword, key] of Object.entries(COMODIDADES_MAP)) {
      if (fullText.includes(keyword)) comodidadesEncontradas[key] = true;
    }
  }

  COMODIDADES_KEYS.forEach(k => {
    result.comodidades[k] = comodidadesEncontradas[k] || false;
  });

  // ── REVIEWS TEXTUAIS ──────────────────────────────────────
  const posSelectors = [
    '.c-review-block__positive p', '[data-testid="review-positive-text"]', '[class*="positive"] p',
  ];
  const negSelectors = [
    '.c-review-block__negative p', '[data-testid="review-negative-text"]', '[class*="negative"] p',
  ];
  for (const sel of posSelectors) {
    const els = doc.querySelectorAll(sel);
    if (els.length > 0) { els.forEach((el, i) => { if (i < 5) result.reviews.positivo.push(el.textContent.trim()); }); break; }
  }
  for (const sel of negSelectors) {
    const els = doc.querySelectorAll(sel);
    if (els.length > 0) { els.forEach((el, i) => { if (i < 5) result.reviews.negativo.push(el.textContent.trim()); }); break; }
  }

  // ── CATEGORIAS DE NOTA ────────────────────────────────────
  // Estilo antigo: #review_list_score_breakdown li[data-question]
  const reviewLis = doc.querySelectorAll('#review_list_score_breakdown li[data-question]');
  reviewLis.forEach(li => {
    if (li.getAttribute('data-question') === 'total') return;
    const name  = li.querySelector('.review_score_name')?.textContent.trim();
    const score = li.querySelector('.review_score_value')?.textContent.trim().replace(',', '.');
    if (!score) {
      const bar = li.querySelector('[data-score]');
      if (bar && name) result.categorias[name] = parseFloat(bar.getAttribute('data-score')) / 10;
    } else if (name) {
      const v = parseFloat(score);
      if (!isNaN(v)) result.categorias[name] = v;
    }
  });

  // Estilo novo: data-testid="review-subscore" e variantes
  if (!Object.keys(result.categorias).length) {
    for (const sel of ['[data-testid="review-subscore"]', '.review-score-widget__item', '[class*="category-bar"]']) {
      const els = doc.querySelectorAll(sel);
      if (!els.length) continue;
      els.forEach(el => {
        const label = el.querySelector('[class*="label"],[class*="title"],[class*="category"]');
        const score = el.querySelector('[class*="score"],[class*="value"],[data-score]');
        if (!label || !score) return;
        const raw = score.getAttribute('data-score') || score.textContent;
        const v = parseFloat(raw.replace(',', '.'));
        const divisor = score.getAttribute('data-score') ? 10 : 1;
        if (!isNaN(v)) result.categorias[label.textContent.trim()] = v / divisor;
      });
      if (Object.keys(result.categorias).length) break;
    }
  }

  // ── REVIEWS TEXTUAIS → gerados a partir das categorias ────
  // (textos individuais são carregados via Ajax — não estão no HTML salvo)
  if (!result.reviews.positivo.length && Object.keys(result.categorias).length) {
    const sorted = Object.entries(result.categorias).sort((a, b) => b[1] - a[1]);
    sorted.filter(([, v]) => v >= 8.0).slice(0, 3)
          .forEach(([k, v]) => result.reviews.positivo.push(`${k}: ${v.toFixed(1)}/10`));
    sorted.filter(([, v]) => v < 7.0).slice(0, 3)
          .forEach(([k, v]) => result.reviews.negativo.push(`${k}: ${v.toFixed(1)}/10`));
  }
  // Badge "Localização excelente!" ou "Staff fantástico" etc.
  const bestBadge = doc.querySelector('.best-review-score-label');
  if (bestBadge) {
    const txt = bestBadge.textContent.trim();
    if (txt && !result.reviews.positivo.some(r => r.includes(txt))) {
      result.reviews.positivo.unshift(txt);
    }
  }

  // ── REVIEW ANALYSIS AUTOMÁTICO ────────────────────────────
  if (result.nota !== null || Object.keys(result.categorias).length) {
    const alertas = [];
    if (result.nota && result.nota < 7.5)
      alertas.push(`Nota geral ${result.nota}/10 abaixo de 7.5 — verifique reviews recentes`);
    const limpeza = result.categorias['Limpeza'];
    if (limpeza && limpeza < 7.0)
      alertas.push(`Limpeza com nota baixa: ${limpeza}/10`);
    const locScore = result.categorias['Localização'];
    if (locScore && locScore >= 9.0)
      alertas.push(`Localização excelente: ${locScore}/10`);
    const n = result.numReviews || 0;
    result.reviewAnalysis = {
      confiabilidade: n >= 50 ? 'alta' : n >= 10 ? 'media' : 'baixa',
      alertas,
    };
  }

  // ── CANCELAMENTO ──────────────────────────────────────────
  const bodyTextLC = bodyText.toLowerCase();
  // "Cancelamento gratuito até X de mês de ANO" / "Free cancellation"
  const cancelGratisMatch = bodyText.match(
    /cancelamento\s+gratuito\s+(?:at[eé]\s+)?([\d]{1,2}\s+de\s+\w+\.?\s+de\s+\d{4}|[\d]{1,2}\/[\d]{1,2}\/\d{4})/i
  ) || bodyText.match(/free cancellation\s+(?:until|before)\s+([A-Za-z\s\d,]+?\d{4})/i);
  if (cancelGratisMatch) {
    result.cancelamento.tipo = 'gratuito';
    result.cancelamento.descricao = 'Cancelamento gratuito até ' + cancelGratisMatch[1].trim();
  }
  if (!result.cancelamento.tipo) {
    if (/(não\s+reembolsável|tarifa\s+não\s+reembolsável|non[- ]refundable)/i.test(bodyText)) {
      result.cancelamento.tipo = 'nao-reembolsavel';
    }
  }

  // ── RECEPÇÃO 24H ──────────────────────────────────────────
  if (/(recep[çc][aã]o\s+24\s*h(?:oras?)?|24[\s-]hour\s+front[\s-]?desk|atendimento\s+24\s*h)/i.test(bodyText)) {
    result.recepcao24h = true;
  }

  // ── CAMAS ─────────────────────────────────────────────────
  const camasKingMatch  = bodyText.match(/(\d+)\s+cama[s]?\s+(?:de\s+casal|king|queen|de\s+casal\s+grande)/i);
  const camasSoltMatch  = bodyText.match(/(\d+)\s+cama[s]?\s+de\s+solteiro/i);
  const sofaCamaMatch   = bodyText.match(/(\d+)\s+sof[aá][- ]cama/i);
  if (camasKingMatch || camasSoltMatch || sofaCamaMatch) {
    result.camas.casal    = camasKingMatch ? parseInt(camasKingMatch[1]) : null;
    result.camas.solteiro = camasSoltMatch ? parseInt(camasSoltMatch[1]) : null;
    result.camas.sofa     = sofaCamaMatch  ? parseInt(sofaCamaMatch[1])  : null;
    const descParts = [];
    if (result.camas.casal)    descParts.push(`${result.camas.casal}× casal`);
    if (result.camas.solteiro) descParts.push(`${result.camas.solteiro}× solteiro`);
    if (result.camas.sofa)     descParts.push(`${result.camas.sofa}× sofá-cama`);
    result.camas.descricao = descParts.join(' + ');
  }

  // ── TAMANHO DO QUARTO ─────────────────────────────────────
  const m2Match = bodyText.match(/(\d+)\s*m[²2](?!\d)/i);
  if (m2Match) {
    const v = parseInt(m2Match[1]);
    if (v > 5 && v < 1000) result.tamanhoM2 = v;
  }

  // ── IDIOMAS DO STAFF ──────────────────────────────────────
  const idiomasMatch = bodyText.match(
    /(?:falamos?|languages?\s+spoken|spoken\s+languages?|idiomas?)\s*[:\-]?\s*([A-Za-zÀ-ú][A-Za-zÀ-ú,\s]{2,80}?)(?:\.|\.|\n|$)/i
  );
  if (idiomasMatch) {
    result.idiomasStaff = idiomasMatch[1].replace(/\s+/g, ' ').trim();
  }

  // ── AEROPORTO: monta objeto mínimo quando táxi grátis ─────
  if (result.taxiGratuito) {
    result.aeroporto = {
      nome: null,          // preencher manualmente
      km: null,            // preencher manualmente
      taxi: 'Grátis (Booking.com)',
      metro: null,
      bus: null,
    };
  }

  return result;
}
