// ============================================================
// app.js — Estado, renderização e eventos do app de hospedagens
// ============================================================

const STORAGE_HOTEIS  = 'viagem2026_hoteis';
const STORAGE_ROTEIRO = 'viagem2026_roteiro';

let AppState = {
  hoteis: {},
  roteiro: [],
  abaAtiva: 'painel',
  comparaCidade: null,
  mapaCidade: null,
};

// Estado do modo "medir rota a pé"
let _medirAtivo = false;

function _resetMedir() {
  _medirAtivo = false;
  clearRota();
  desativarMedirRota();
  const btn    = document.getElementById('btn-medir-rota');
  const status = document.getElementById('medir-status');
  if (btn)    { btn.textContent = '📏 Medir rota a pé'; btn.classList.remove('ativo'); }
  if (status) { status.style.display = 'none'; status.innerHTML = ''; }
}

// ============================================================
// ESTADO / PERSISTÊNCIA
// ============================================================

function initState() {
  // Carrega hotéis do localStorage
  try {
    const raw = localStorage.getItem(STORAGE_HOTEIS);
    if (raw) AppState.hoteis = JSON.parse(raw);
  } catch (_) {}

  // Seed hotéis confirmados — hotéis com status 'confirmado' sempre recebem dados atualizados do seed
  HOTEIS_SEED.forEach(h => {
    if (h.status === 'confirmado' || !AppState.hoteis[h.id]) AppState.hoteis[h.id] = { ...h };
  });

  // Carrega roteiro
  try {
    const raw = localStorage.getItem(STORAGE_ROTEIRO);
    if (raw) AppState.roteiro = JSON.parse(raw);
    else AppState.roteiro = JSON.parse(JSON.stringify(ROTEIRO));
  } catch (_) {
    AppState.roteiro = JSON.parse(JSON.stringify(ROTEIRO));
  }

  saveState();
}

function saveState() {
  localStorage.setItem(STORAGE_HOTEIS,  JSON.stringify(AppState.hoteis));
  localStorage.setItem(STORAGE_ROTEIRO, JSON.stringify(AppState.roteiro));
}

// ============================================================
// HELPERS
// ============================================================

function gerarId() {
  return 'h-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5);
}

function formatarData(iso) {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

function formatarPreco(val) {
  if (val === null || val === undefined || val === 0) return '—';
  return 'R$ ' + Number(val).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Total comprometido = hospedagem paga + taxa municipal (no hotel) + caução (reembolsável)
function totalComprometido(h) {
  return (h.precoTotal || 0) + (h.taxaMunicipal || 0) + (h.caucao || 0);
}

// Linha de breakdown de taxas para exibição compacta
function feesLine(h) {
  const parts = [];
  if (h.taxaMunicipal) parts.push(`${formatarPreco(h.taxaMunicipal)} taxa mun.`);
  if (h.caucao)        parts.push(`${formatarPreco(h.caucao)} caução`);
  return parts.length ? parts.join(' + ') : null;
}

function validarNoites(h) {
  if (!h.checkIn || !h.checkOut) return null;
  const diff = Math.round((new Date(h.checkOut) - new Date(h.checkIn)) / 86400000);
  return h.noites !== diff ? `⚠️ ${h.noites}n declarada(s) · ${diff}n real(is)` : null;
}

function getConfiabilidadeLabel(numReviews) {
  if (!numReviews) return { txt: '—', cls: 'muted' };
  if (numReviews < 10) return { txt: `⚠️ Baixa (${numReviews} av.)`, cls: 'alerta' };
  if (numReviews < 50) return { txt: `🟡 Razoável (${numReviews} av.)`, cls: '' };
  return { txt: `🟢 Confiável (${numReviews} av.)`, cls: 'ok' };
}

function getBandeira(pais) {
  return { Portugal: '🇵🇹', Espanha: '🇪🇸', Itália: '🇮🇹' }[pais] || '🌍';
}

function renderCancelBadge(h) {
  const c = h.cancelamento;
  if (!c || !c.tipo) return '—';
  const data = c.dataLimite ? ' até ' + formatarData(c.dataLimite) : '';
  const desc = c.descricao ? ` <small class="muted">${c.descricao}</small>` : '';
  if (c.tipo === 'gratuito')         return `<span class="ok">✅ Grátis${data}</span>${desc}`;
  if (c.tipo === 'parcial')          return `<span style="color:var(--warning)">⚠️ Parcial${data}</span>${desc}`;
  if (c.tipo === 'nao-reembolsavel') return `<span class="alerta">❌ Não reembolsável</span>${desc}`;
  return '—';
}

function renderCamasStr(h) {
  const c = h.camas;
  if (!c) return '—';
  if (c.descricao) return c.descricao;
  const partes = [];
  if (c.casal)    partes.push(`${c.casal}× casal`);
  if (c.solteiro) partes.push(`${c.solteiro}× solteiro`);
  if (c.sofa)     partes.push(`${c.sofa}× sofá-cama`);
  return partes.length ? partes.join(' + ') : '—';
}

function renderSegurancaStr(h) {
  const s = h.segurancaBairro;
  if (!s || (!s.nota && !s.descricao)) return '—';
  if (!s.nota) return s.descricao;
  const stars = '★'.repeat(s.nota) + '☆'.repeat(5 - s.nota);
  const cls = s.nota >= 4 ? 'ok' : s.nota >= 3 ? '' : 'alerta';
  const desc = s.descricao ? ` <small class="muted">${s.descricao}</small>` : '';
  return `<span class="${cls}">${stars} (${s.nota}/5)</span>${desc}`;
}

function formatarEur(val) {
  if (val === null || val === undefined || val === 0) return '—';
  return '€ ' + Number(val).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

const PROX_MODO_LABEL = { trem: '🚆 Trem', aviao: '✈️ Avião', onibus: '🚌 Ônibus', carro: '🚗 Carro' };

// ============================================================
// LIGHTBOX
// ============================================================

let _lbId = null, _lbIdx = 0;

function abrirLightbox(hotelId, idx) {
  _lbId  = hotelId;
  _lbIdx = idx || 0;
  _lbRender();
  document.getElementById('lightbox-overlay').classList.add('active');
}

function _lbFotos() {
  return AppState.hoteis[_lbId]?.fotos || [];
}

function _lbRender() {
  const fotos = _lbFotos();
  if (!fotos.length) return;
  _lbIdx = Math.max(0, Math.min(_lbIdx, fotos.length - 1));
  const img  = document.getElementById('lightbox-img');
  const info = document.getElementById('lightbox-info');
  const prev = document.getElementById('lightbox-prev');
  const next = document.getElementById('lightbox-next');
  img.src = fotos[_lbIdx];
  img.alt = AppState.hoteis[_lbId]?.nome || '';
  info.innerHTML = `${AppState.hoteis[_lbId]?.nome || ''} &nbsp;·&nbsp; <strong>${_lbIdx + 1} / ${fotos.length}</strong>`;
  prev.style.visibility = fotos.length > 1 ? 'visible' : 'hidden';
  next.style.visibility = fotos.length > 1 ? 'visible' : 'hidden';
}

function fecharLightbox() {
  document.getElementById('lightbox-overlay').classList.remove('active');
  document.getElementById('lightbox-img').src = '';
}

function getHoteisCidade(cidadeId) {
  return Object.values(AppState.hoteis).filter(h => h.cidadeId === cidadeId);
}

function getCidade(cidadeId) {
  return AppState.roteiro.find(c => c.id === cidadeId);
}

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// ============================================================
// SISTEMA DE ABAS
// ============================================================

function switchTab(nome) {
  AppState.abaAtiva = nome;
  document.querySelectorAll('.tab-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.tab === nome)
  );
  document.querySelectorAll('.tab-section').forEach(s =>
    s.classList.toggle('active', s.id === 'tab-' + nome)
  );
  renderTab(nome);
}

function renderTab(nome) {
  const fns = {
    painel:    renderPainel,
    adicionar: renderAdicionar,
    comparar:  renderComparar,
    mapa:      renderMapa,
    roteiro:   renderRoteiro,
  };
  if (fns[nome]) fns[nome]();
}

// ============================================================
// ABA 1: PAINEL
// ============================================================

function renderPainel() {
  const container = document.getElementById('painel-content');
  if (!container) return;

  container.innerHTML = AppState.roteiro.map(cidade => {
    const hoteis = getHoteisCidade(cidade.id);
    const confirmado = hoteis.find(h => h.status === 'confirmado');
    const candidatos = hoteis.filter(h => h.status === 'candidato');

    let cls = 'vazio', badge = '⚠️ Sem hotel';
    if (confirmado)        { cls = 'confirmado'; badge = '✅ Confirmado'; }
    else if (candidatos.length) { cls = 'candidatos'; badge = `🔍 ${candidatos.length} candidato(s)`; }

    const cardsHtml = hoteis.length
      ? hoteis.map(h => renderMiniCard(h, cidade.id)).join('')
      : '<p class="empty-msg">Nenhum hotel cadastrado.</p>';

    return `
<div class="cidade-card ${cls}">
  <div class="cidade-header">
    <div class="cidade-info">
      <span class="cidade-bandeira">${getBandeira(cidade.pais)}</span>
      <div>
        <h3 class="cidade-nome">${cidade.cidade}</h3>
        <span class="cidade-datas">${formatarData(cidade.chegada)} → ${formatarData(cidade.partida)} · ${cidade.noites} noite(s)</span>
      </div>
    </div>
    <div class="cidade-acoes">
      <span class="badge badge-${cls}">${badge}</span>
      <button class="btn btn-sm btn-primary" onclick="abrirAdicionarHotel('${cidade.id}')">+ Adicionar</button>
    </div>
  </div>
  <div class="hoteis-grid">${cardsHtml}</div>
</div>`;
  }).join('');
}

function renderMiniCard(hotel, cidadeId) {
  const icones = COMODIDADES_KEYS
    .filter(k => hotel.comodidades?.[k])
    .map(k => `<span title="${COMODIDADES_LABELS[k]}">${COMODIDADES_ICONS[k]}</span>`)
    .join('');

  const botoesExtra = hotel.status !== 'confirmado'
    ? `<button class="btn btn-xs btn-success" onclick="confirmarHotel('${hotel.id}','${cidadeId}')">✅ Confirmar</button>
       <button class="btn btn-xs btn-danger"  onclick="removerHotel('${hotel.id}')">✕</button>`
    : '';

  const fees = feesLine(hotel);
  const total = totalComprometido(hotel);

  const fotoUrl = hotel.fotos?.[0] || null;

  return `
<div class="hotel-mini-card ${hotel.status}">
  ${fotoUrl ? `<img class="hotel-mini-foto" src="${fotoUrl}" alt="${hotel.nome}" loading="lazy" onerror="this.style.display='none'" onclick="abrirLightbox('${hotel.id}',0)">` : ''}
  <div class="hotel-mini-header">
    <span class="hotel-mini-nome">${hotel.nome}</span>
    <span class="badge badge-${hotel.status}">${hotel.status === 'confirmado' ? '✅' : '🔍'}</span>
  </div>
  ${hotel.nota ? `<div class="hotel-mini-meta">⭐ ${hotel.nota}${hotel.numReviews ? ` <small>(${hotel.numReviews.toLocaleString('pt-BR')} av.)</small>` : ''}</div>` : ''}
  ${hotel.cancelamento?.tipo ? `<div class="hotel-mini-cancel">${renderCancelBadge(hotel)}</div>` : ''}
  <div class="hotel-mini-meta muted">
    ${hotel.precoNoite ? formatarPreco(hotel.precoNoite) + '/noite' : ''}
    ${hotel.precoTotal ? ` · hospedagem: ${formatarPreco(hotel.precoTotal)}` : ''}
  </div>
  ${fees ? `<div class="hotel-mini-fees">+ ${fees}</div>` : ''}
  ${total > (hotel.precoTotal || 0) ? `<div class="hotel-mini-total">Total comprometido: <strong>${formatarPreco(total)}</strong></div>` : ''}
  <div class="comodidades-icons">${icones || '<small class="muted">—</small>'}</div>
  <div class="hotel-mini-actions">
    <button class="btn btn-xs" onclick="verDetalhes('${hotel.id}')">Detalhes</button>
    <button class="btn btn-xs" onclick="irParaComparar('${cidadeId}')">Comparar</button>
    ${botoesExtra}
  </div>
</div>`;
}

// ============================================================
// ABA 2: ADICIONAR
// ============================================================

function renderAdicionar() {
  const sel = document.getElementById('form-cidade');
  if (sel) {
    sel.innerHTML = AppState.roteiro
      .map(c => `<option value="${c.id}">${c.cidade}</option>`)
      .join('');
  }
}

function switchSubAba(subAba) {
  document.querySelectorAll('.sub-tab-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.subTab === subAba)
  );
  document.querySelectorAll('.sub-tab-content').forEach(s =>
    s.classList.toggle('active', s.id === 'subTab-' + subAba)
  );
}

function parsearHTML() {
  const textarea = document.getElementById('html-input');
  const preview  = document.getElementById('parse-preview');
  if (!textarea || !preview) return;

  const html = textarea.value.trim();
  if (!html) {
    preview.innerHTML = '<p class="msg-error">Cole o HTML da página do Booking.com acima.</p>';
    return;
  }

  preview.innerHTML = '<p class="muted">Analisando…</p>';

  try {
    const data = parseBookingHTML(html);
    window._parsedData = data;

    const comodHtml = COMODIDADES_KEYS.map(k =>
      `<span class="${data.comodidades[k] ? 'tag-sim' : 'tag-nao'}">${COMODIDADES_ICONS[k]} ${COMODIDADES_LABELS[k]}</span>`
    ).join('');

    const row = (label, val) => `<tr><td class="td-label">${label}</td><td>${val}</td></tr>`;

    preview.innerHTML = `
<div class="parse-result">
  <h4>Dados extraídos</h4>
  <table class="preview-table">
    ${row('Nome',        data.nome      || '<em class="muted">não encontrado</em>')}
    ${row('Endereço',    data.endereco  || '<em class="muted">não encontrado</em>')}
    ${row('Nota',        data.nota      || '<em class="muted">não encontrado</em>')}
    ${row('Avaliações',  data.numReviews ? data.numReviews.toLocaleString('pt-BR') + ' avaliações' : '<em class="muted">não encontrado</em>')}
    ${row('Noites',      data.noites    ? `${data.noites} noite(s)` : '<em class="muted">não encontrado</em>')}
    ${row('Preço total', data.precoTotal ? formatarPreco(data.precoTotal) + ' <em class="muted">(BRL, incl. impostos)</em>' : '<em class="muted">não encontrado</em>')}
    ${row('Preço/noite', data.precoNoite ? formatarPreco(data.precoNoite) : '<em class="muted">não encontrado</em>')}
    ${row('Coordenadas', data.lat       ? `${data.lat.toFixed(5)}, ${data.lng.toFixed(5)}` : '<em class="muted">não encontrado</em>')}
    ${row('Check-in',    data.checkInHora  || '<em class="muted">não encontrado</em>')}
    ${row('Check-out',   data.checkOutHora || '<em class="muted">não encontrado</em>')}
    ${row('Táxi grátis', data.taxiGratuito === true ? '<span class="ok">✅ Sim</span>' : '<span class="muted">❌ Não detectado</span>')}
    ${row('🚇 Metro',    data.transporte?.metro?.disponivel ? `✅ ${data.transporte.metro.linhas || 'detectado'}` : '<em class="muted">não detectado</em>')}
    ${data.taxiGratuito && data.aeroporto ? row('✈️ Táxi aeroporto', `<span class="ok">✅ ${data.aeroporto.taxi}</span>`) : ''}
    ${row('URL',          data.url ? `<a href="${data.url}" target="_blank" rel="noopener" style="font-size:0.8rem">${data.url.replace(/^https?:\/\//, '').substring(0, 55)}…</a>` : '<em class="muted">não encontrado</em>')}
    ${row('Cancelamento', data.cancelamento?.tipo ? renderCancelBadge(data) : '<em class="muted">não detectado</em>')}
    ${row('Recepção 24h', data.recepcao24h === true ? '<span class="ok">✅ Detectado</span>' : '<em class="muted">não detectado</em>')}
    ${row('€ Total',      data.precoTotalEur ? formatarEur(data.precoTotalEur) : '<em class="muted">não encontrado</em>')}
    ${row('€ / noite',    data.precoNoiteEur ? formatarEur(data.precoNoiteEur) : '<em class="muted">não encontrado</em>')}
    ${row('Camas',        data.camas?.descricao || '<em class="muted">não detectado</em>')}
    ${row('Tamanho',      data.tamanhoM2 ? `${data.tamanhoM2} m²` : '<em class="muted">não detectado</em>')}
    ${row('Idiomas',      data.idiomasStaff || '<em class="muted">não detectado</em>')}
  </table>
  ${Object.keys(data.categorias||{}).length ? `
  <h5>📊 Subcategorias de avaliação</h5>
  <div class="tags-row">${
    Object.entries(data.categorias).sort((a,b)=>b[1]-a[1]).map(([k,v])=>{
      const cls = v >= 8.5 ? 'tag-sim' : v < 7.0 ? 'tag-nao' : '';
      return `<span class="${cls}">${k}: <strong>${v.toFixed(1)}</strong></span>`;
    }).join('')
  }</div>` : ''}
  <h5>Comodidades detectadas</h5>
  <div class="tags-row">${comodHtml}</div>
  ${data.reviews.positivo.length ? `<h5>Positivos</h5><ul>${data.reviews.positivo.slice(0,3).map(r=>`<li>👍 ${r}</li>`).join('')}</ul>` : ''}
  ${data.reviews.negativo.length ? `<h5>Negativos</h5><ul>${data.reviews.negativo.slice(0,3).map(r=>`<li>👎 ${r}</li>`).join('')}</ul>` : ''}
  ${data.fotos?.length ? `<h5>📷 ${data.fotos.length} foto(s) extraída(s)</h5><div class="foto-gallery">${data.fotos.map(u=>`<img src="${u}" loading="lazy" onerror="this.style.display='none'" onclick="window.open('${u}','_blank')" title="Abrir em nova aba">`).join('')}</div>` : ''}
  <div class="parse-actions">
    <label>Cidade:</label>
    <select id="parse-cidade">
      ${AppState.roteiro.map(c=>`<option value="${c.id}">${c.cidade}</option>`).join('')}
    </select>
    <button class="btn btn-primary" onclick="salvarHotelParsed()">💾 Salvar Hotel</button>
  </div>
</div>`;
  } catch (e) {
    preview.innerHTML = `<p class="msg-error">Erro ao analisar HTML: ${e.message}</p>`;
    console.error(e);
  }
}

function salvarHotelParsed() {
  const data = window._parsedData;
  if (!data) return;

  const cidadeId = document.getElementById('parse-cidade').value;
  const cidade = getCidade(cidadeId);
  if (!cidade) return;

  const hotel = {
    id: gerarId(),
    nome: data.nome || 'Hotel sem nome',
    cidade: cidade.cidade,
    cidadeId,
    pais: cidade.pais,
    endereco: data.endereco || '',
    lat: data.lat,
    lng: data.lng,
    nota: data.nota,
    numReviews: data.numReviews,
    precoNoite: data.precoNoite,
    precoTotal: data.precoTotal,
    noites: data.noites || cidade.noites,
    status: 'candidato',
    bookingRef: '',
    pin: '',
    checkIn: cidade.chegada,
    checkInHora: data.checkInHora || null,
    checkOut: cidade.partida,
    checkOutHora: data.checkOutHora || null,
    taxaMunicipal: 0,
    caucao: 0,
    taxiGratuito: data.taxiGratuito ?? null,
    transporte: data.transporte || null,
    aeroporto: data.aeroporto || null,
    comodidades: data.comodidades,
    categorias: data.categorias || {},
    reviews: data.reviews,
    reviewAnalysis: data.reviewAnalysis || null,
    fotos: data.fotos || [],
    precoTotalEur: data.precoTotalEur || null,
    precoNoiteEur: data.precoNoiteEur || null,
    url: data.url || '',
    cancelamento: data.cancelamento || { tipo: '', dataLimite: null, descricao: '' },
    camas: data.camas || { casal: null, solteiro: null, sofa: null, descricao: '' },
    tamanhoM2: data.tamanhoM2 || null,
    andar: null,
    recepcao24h: data.recepcao24h !== undefined ? data.recepcao24h : null,
    checkInInfo: data.checkInInfo || '',
    idiomasStaff: data.idiomasStaff || '',
    segurancaBairro: { nota: null, descricao: '' },
    transporteProxCidade: { modo: '', info: '', estacaoKm: null },
    notas: '',
    dataAdicionado: new Date().toISOString().split('T')[0]
  };

  AppState.hoteis[hotel.id] = hotel;
  saveState();

  document.getElementById('html-input').value = '';
  document.getElementById('parse-preview').innerHTML =
    '<p class="msg-ok">✅ Hotel salvo! Redirecionando…</p>';
  setTimeout(() => switchTab('painel'), 1400);
}

function salvarHotelManual() {
  const g = id => document.getElementById(id);

  const cidadeId = g('form-cidade').value;
  const cidade = getCidade(cidadeId);
  if (!cidade) return;

  const nome = g('form-nome').value.trim();
  if (!nome) { alert('Nome é obrigatório.'); return; }

  const comodidades = {};
  COMODIDADES_KEYS.forEach(k => {
    comodidades[k] = g('form-comodo-' + k)?.checked || false;
  });

  const hotel = {
    id: gerarId(),
    nome,
    cidade: cidade.cidade,
    cidadeId,
    pais: cidade.pais,
    endereco: g('form-endereco').value.trim(),
    lat: parseFloat(g('form-lat').value) || null,
    lng: parseFloat(g('form-lng').value) || null,
    nota: parseFloat(g('form-nota').value) || null,
    numReviews: parseInt(g('form-reviews').value) || null,
    precoTotal: parseFloat(g('form-preco-total').value) || null,
    precoNoite: parseFloat(g('form-preco-noite').value) || null,
    noites: cidade.noites,
    status: 'candidato',
    bookingRef: g('form-booking-ref').value.trim(),
    pin: g('form-pin').value.trim(),
    checkIn: cidade.chegada,
    checkOut: cidade.partida,
    taxaMunicipal: parseFloat(g('form-taxa').value) || 0,
    caucao: parseFloat(g('form-caucao').value) || 0,
    comodidades,
    reviews: { positivo: [], negativo: [] },
    fotos: (g('form-fotos').value || '').split('\n').map(s => s.trim()).filter(Boolean),
    precoTotalEur: parseFloat(g('form-preco-total-eur').value) || null,
    precoNoiteEur: parseFloat(g('form-preco-noite-eur').value) || null,
    url: g('form-url').value.trim(),
    cancelamento: {
      tipo: g('form-cancel-tipo').value,
      dataLimite: g('form-cancel-data').value || null,
      descricao: g('form-cancel-desc').value.trim()
    },
    camas: {
      casal:    parseInt(g('form-camas-casal').value)    || null,
      solteiro: parseInt(g('form-camas-solteiro').value) || null,
      sofa:     parseInt(g('form-camas-sofa').value)     || null,
      descricao: g('form-camas-desc').value.trim()
    },
    tamanhoM2: parseFloat(g('form-tamanho-m2').value) || null,
    andar: g('form-andar').value !== '' ? parseInt(g('form-andar').value) : null,
    recepcao24h: g('form-recepcao24h').value === 'true' ? true : g('form-recepcao24h').value === 'false' ? false : null,
    checkInInfo: g('form-checkin-info').value.trim(),
    idiomasStaff: g('form-idiomas-staff').value.trim(),
    segurancaBairro: {
      nota: parseInt(g('form-seguranca-nota').value) || null,
      descricao: g('form-seguranca-desc').value.trim()
    },
    transporteProxCidade: {
      modo: g('form-prox-modo').value,
      info: g('form-prox-info').value.trim(),
      estacaoKm: parseFloat(g('form-prox-estacao-km').value) || null
    },
    notas: g('form-notas').value.trim(),
    dataAdicionado: new Date().toISOString().split('T')[0]
  };

  AppState.hoteis[hotel.id] = hotel;
  saveState();
  document.getElementById('form-manual').reset();
  showToast('Hotel salvo com sucesso!');
  switchTab('painel');
}

async function geocodarFormulario() {
  const endereco = document.getElementById('form-endereco').value.trim();
  const cidade = getCidade(document.getElementById('form-cidade').value);
  if (!endereco) { alert('Preencha o endereço primeiro.'); return; }

  const btn = document.getElementById('btn-geocodar');
  if (btn) btn.textContent = '⏳ Buscando…';

  const query = endereco + (cidade ? ', ' + cidade.cidade : '');
  const coords = await geocode(query);

  if (btn) btn.textContent = '📍 Geocodificar';

  if (coords) {
    document.getElementById('form-lat').value = coords.lat.toFixed(6);
    document.getElementById('form-lng').value = coords.lng.toFixed(6);
    showToast(`Coords: ${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}`);
  } else {
    alert('Não foi possível encontrar coordenadas para esse endereço.');
  }
}

// ============================================================
// ABA 3: COMPARAR
// ============================================================

function renderComparar() {
  const sel = document.getElementById('comp-cidade-sel');
  if (!sel) return;

  sel.innerHTML = '<option value="">— Selecionar cidade —</option>' +
    AppState.roteiro.map(c => `<option value="${c.id}">${c.cidade}</option>`).join('');

  if (AppState.comparaCidade) {
    sel.value = AppState.comparaCidade;
    renderTabelaComparacao(AppState.comparaCidade);
  } else {
    document.getElementById('comp-content').innerHTML =
      '<p class="empty-msg">Selecione uma cidade para comparar hotéis.</p>';
  }
}

function irParaComparar(cidadeId) {
  AppState.comparaCidade = cidadeId;
  switchTab('comparar');
}

function renderTabelaComparacao(cidadeId) {
  AppState.comparaCidade = cidadeId;
  const content = document.getElementById('comp-content');
  if (!content) return;

  const cidade = getCidade(cidadeId);
  const hoteis = getHoteisCidade(cidadeId);

  if (!cidade || hoteis.length === 0) {
    content.innerHTML = '<p class="empty-msg">Nenhum hotel cadastrado para esta cidade. Use "Adicionar" para incluir candidatos.</p>';
    return;
  }

  const confId = cidade.hotelConfirmadoId;

  // Cabeçalho das colunas
  const colHeaders = hoteis.map(h => `
<th class="${h.id === confId ? 'col-conf' : ''}">
  ${h.nome}
  <br><span class="badge badge-${h.status}">${h.status}</span>
</th>`).join('');

  const cel = (h, val) => `<td class="${h.id === confId ? 'col-conf' : ''}">${val}</td>`;

  const rows = [
    { label: 'Foto', fn: h => h.fotos?.[0]
        ? `<img class="comp-foto" src="${h.fotos[0]}" alt="${h.nome}" loading="lazy" onerror="this.style.display='none'" onclick="abrirLightbox('${h.id}',0)" title="Clique para ver todas as fotos">`
        : '—' },
    { label: 'R$ / noite',        fn: h => h.precoNoite ? formatarPreco(h.precoNoite) : '—' },
    { label: 'Hospedagem (pago)',  fn: h => h.precoTotal ? formatarPreco(h.precoTotal) : '—' },
    { label: 'Taxa Municipal',    fn: h => h.taxaMunicipal ? `${formatarPreco(h.taxaMunicipal)} <small class="muted">(no hotel)</small>` : '<span class="muted">—</span>' },
    { label: 'Caução',            fn: h => h.caucao ? `${formatarPreco(h.caucao)} <small class="muted">(reemb.)</small>` : '<span class="muted">—</span>' },
    { label: 'Total comprometido',fn: h => `<strong>${formatarPreco(totalComprometido(h))}</strong>` },
    { label: '€ / noite',         fn: h => h.precoNoiteEur != null ? formatarEur(h.precoNoiteEur) : '—' },
    { label: '€ Total',           fn: h => h.precoTotalEur != null ? formatarEur(h.precoTotalEur) : '—' },
    { label: 'Nota',              fn: h => h.nota ? `⭐ ${h.nota}` : '—' },
    { label: 'Avaliações',        fn: h => h.numReviews ? h.numReviews.toLocaleString('pt-BR') : '—' },
    { label: 'Check-in',         fn: h => h.checkInHora  ? `${formatarData(h.checkIn)} · ${h.checkInHora}`  : formatarData(h.checkIn) },
    { label: 'Check-out',        fn: h => h.checkOutHora ? `${formatarData(h.checkOut)} · ${h.checkOutHora}` : formatarData(h.checkOut) },
    { label: 'Cancelamento',      fn: h => renderCancelBadge(h) },
    { sep: '🛏️ Comodidades' },
    ...COMODIDADES_KEYS.map(k => ({
      label: `${COMODIDADES_ICONS[k]} ${COMODIDADES_LABELS[k]}`,
      fn: h => h.comodidades?.[k] ? '<span class="sim">✅</span>' : '<span class="nao">❌</span>'
    })),
    { sep: '🛌 Quarto' },
    { label: 'Camas',    fn: h => renderCamasStr(h) },
    { label: 'Tamanho',  fn: h => h.tamanhoM2 ? `${h.tamanhoM2} m²` : '—' },
    { label: 'Andar',    fn: h => h.andar != null ? (h.andar === 0 ? 'Térreo' : `${h.andar}º`) : '—' },
  ];

  // Linhas de distância
  const comCoords = hoteis.filter(h => h.lat && h.lng);
  if (comCoords.length && cidade.pontosTuristicos?.length) {
    rows.push({ sep: '📍 Distâncias' });
    cidade.pontosTuristicos.forEach(pt => {
      rows.push({
        label: pt.nome,
        fn: h => {
          if (!h.lat || !h.lng) return '—';
          const d = calcDistanciaKm(h.lat, h.lng, pt.lat, pt.lng);
          const cls = d < 1 ? 'dist-near' : d < 2.5 ? 'dist-mid' : 'dist-far';
          return `<span class="${cls}">${d.toFixed(1)} km</span>`;
        }
      });
    });
  }

  // Transporte, aeroporto, avaliações
  rows.push({ sep: '🚇 Transporte e Logística' });
  rows.push({ label: 'Noites (validação)', fn: h => {
    const err = validarNoites(h);
    return err ? `<span class="alerta">${err}</span>` : `<span class="ok">✓ ${h.noites} noite(s)</span>`;
  }});
  rows.push({ label: 'Táxi gratuito', fn: h => h.taxiGratuito === true ? '<span class="ok">✅ Sim</span>' : h.taxiGratuito === false ? '❌ Não' : '—' });
  rows.push({ label: '🚇 Metro', fn: h => h.transporte?.metro?.disponivel ? `✅ ${h.transporte.metro.linhas || ''} · centro ${h.transporte.metro.tempoCentro || ''}` : h.transporte ? '❌' : '—' });
  rows.push({ label: '🚌 Ônibus', fn: h => h.transporte?.onibus?.disponivel ? `✅ ${h.transporte.onibus.info || ''}` : h.transporte ? '❌' : '—' });
  rows.push({ label: 'Recepção 24h', fn: h => h.recepcao24h === true ? '<span class="ok">✅ Sim</span>' : h.recepcao24h === false ? '❌ Horário limitado' : '—' });
  rows.push({ label: 'Info Check-in', fn: h => h.checkInInfo || '—' });
  rows.push({ label: 'Idiomas Staff', fn: h => h.idiomasStaff || '—' });
  rows.push({ label: 'Segurança Bairro', fn: h => renderSegurancaStr(h) });

  rows.push({ sep: '✈️ Aeroporto' });
  rows.push({ label: 'Distância', fn: h => h.aeroporto?.km ? `${h.aeroporto.km} km${h.aeroporto.nome ? ' — ' + h.aeroporto.nome : ''}` : '—' });
  rows.push({ label: 'Táxi', fn: h => {
    if (h.aeroporto?.taxi) return `<span class="${h.taxiGratuito ? 'ok' : ''}">${h.aeroporto.taxi}</span>`;
    if (h.taxiGratuito) return '<span class="ok">✅ Grátis (Booking.com)</span>';
    return h.taxiGratuito === false ? '❌ Não incluso' : '—';
  }});
  rows.push({ label: 'Metro', fn: h => h.aeroporto?.metro || '—' });
  rows.push({ label: 'Ônibus', fn: h => h.aeroporto?.bus || '—' });

  rows.push({ sep: '🚆 Próxima Cidade' });
  rows.push({ label: 'Modo', fn: h => {
    const p = h.transporteProxCidade;
    return (p?.modo && PROX_MODO_LABEL[p.modo]) ? PROX_MODO_LABEL[p.modo] : (p?.modo || '—');
  }});
  rows.push({ label: 'Detalhes', fn: h => h.transporteProxCidade?.info || '—' });
  rows.push({ label: 'Dist. Estação/Aeroporto', fn: h => h.transporteProxCidade?.estacaoKm ? `${h.transporteProxCidade.estacaoKm} km` : '—' });

  rows.push({ sep: '💬 Avaliações' });
  rows.push({ label: 'Confiabilidade', fn: h => { const c = getConfiabilidadeLabel(h.numReviews); return `<span class="${c.cls}">${c.txt}</span>`; }});
  rows.push({ label: 'Alertas', fn: h => h.reviewAnalysis?.alertas?.length ? h.reviewAnalysis.alertas.map(a => `<small>⚠️ ${a}</small>`).join('<br>') : '<span class="muted">—</span>' });
  rows.push({ label: '👍 Positivos', fn: h => h.reviews?.positivo?.length ? h.reviews.positivo.map(r => `<small>${r}</small>`).join('<br>') : '<span class="muted">—</span>' });
  rows.push({ label: '👎 Negativos', fn: h => h.reviews?.negativo?.length ? h.reviews.negativo.map(r => `<small>${r}</small>`).join('<br>') : '<span class="muted">—</span>' });
  rows.push({ label: '📊 Por categoria', fn: h => {
    const cats = h.categorias || {};
    if (!Object.keys(cats).length) return '<span class="muted">—</span>';
    return Object.entries(cats)
      .sort((a,b) => b[1]-a[1])
      .map(([k,v]) => {
        const cls = v >= 8.5 ? 'ok' : v < 7.0 ? 'alerta' : '';
        return `<small class="${cls}">${k}: <strong>${v.toFixed(1)}</strong></small>`;
      }).join(' · ');
  }});
  rows.push({ label: 'Link', fn: h => h.url ? `<a href="${h.url}" target="_blank" rel="noopener" style="color:var(--primary);font-size:0.8rem">↗ Booking.com</a>` : '—' });

  const rowsHtml = rows.map(row => {
    if (row.sep) {
      return `<tr class="sep-row"><td colspan="${hoteis.length + 1}">${row.sep}</td></tr>`;
    }
    return `<tr>
<td class="row-label">${row.label}</td>
${hoteis.map(h => cel(h, row.fn(h))).join('')}
</tr>`;
  }).join('');

  content.innerHTML = `
<div class="comp-wrap">
  <table class="comp-table">
    <thead><tr><th></th>${colHeaders}</tr></thead>
    <tbody>${rowsHtml}</tbody>
  </table>
</div>`;
}

// ============================================================
// ABA 4: MAPA
// ============================================================

function renderMapa() {
  const sel = document.getElementById('map-cidade-sel');
  if (!sel) return;

  sel.innerHTML = '<option value="">— Selecionar cidade —</option>' +
    AppState.roteiro.map(c => `<option value="${c.id}">${c.cidade}</option>`).join('');

  if (AppState.mapaCidade) {
    sel.value = AppState.mapaCidade;
    setTimeout(() => mostrarMapaCidade(AppState.mapaCidade), 150);
  } else {
    setTimeout(() => {
      if (!leafletMap) initMap('map-container', 43.5, 11.0, 5);
      else leafletMap.invalidateSize();
    }, 150);
  }
}

function mostrarMapaCidade(cidadeId) {
  AppState.mapaCidade = cidadeId;
  const cidade = getCidade(cidadeId);
  if (!cidade) return;

  // Reseta modo de medição ao trocar de cidade
  _resetMedir();

  const hoteis = getHoteisCidade(cidadeId);
  const zoom   = cidade.mapZoom || 14;

  // Define hotel confirmado como referência para distâncias/rotas nos popups
  const conf = hoteis.find(h => h.status === 'confirmado' && h.lat && h.lng);
  setHotelReferencia(conf?.lat || null, conf?.lng || null);

  if (!leafletMap) {
    initMap('map-container', cidade.centroLat, cidade.centroLng, zoom);
  } else {
    leafletMap.invalidateSize();
    clearMarkers();
    leafletMap.setView([cidade.centroLat, cidade.centroLng], zoom);
  }

  // Hotéis
  hoteis.forEach(h => {
    if (h.lat && h.lng) {
      const info = [
        h.precoNoite    ? formatarPreco(h.precoNoite) + '/noite' : '',
        h.nota          ? `⭐ ${h.nota}` : '',
        h.taxaMunicipal ? `+${formatarPreco(h.taxaMunicipal)} taxa` : '',
      ].filter(Boolean).join(' · ');
      addMarkerHotel(h.lat, h.lng, h.nome, h.status, info);
    }
  });

  // Atrações turísticas
  (cidade.pontosTuristicos || []).forEach(pt => {
    addMarkerPonto(pt.lat, pt.lng, pt.nome);
  });

  // Estações de metrô
  (cidade.metroStations || []).forEach(m => {
    addMarkerMetro(m.lat, m.lng, m.nome, m.linha);
  });

  // Ônibus / corredores
  (cidade.onibusCorredores || []).forEach(b => {
    addMarkerOnibus(b.lat, b.lng, b.nome);
  });

  // Aeroporto
  if (cidade.aeroporto) {
    const a = cidade.aeroporto;
    addMarkerAeroporto(a.lat, a.lng, a.nome, a.info || null);
  }

  setTimeout(fitMapToMarkers, 350);
  renderTabelaDistancias(cidadeId);
}

function renderTabelaDistancias(cidadeId) {
  const container = document.getElementById('dist-table-container');
  if (!container) return;

  const cidade = getCidade(cidadeId);
  const hoteis = getHoteisCidade(cidadeId).filter(h => h.lat && h.lng);

  if (!cidade || hoteis.length === 0 || !cidade.pontosTuristicos?.length) {
    container.innerHTML = hoteis.length === 0
      ? '<p class="empty-msg" style="margin-top:12px">Adicione coordenadas aos hotéis para ver distâncias.</p>'
      : '';
    return;
  }

  const headers = hoteis.map(h => `<th>${h.nome}</th>`).join('');
  const rowsHtml = cidade.pontosTuristicos.map(pt => {
    const cells = hoteis.map(h => {
      const d = calcDistanciaKm(h.lat, h.lng, pt.lat, pt.lng);
      const cls = d < 1 ? 'dist-near' : d < 2.5 ? 'dist-mid' : 'dist-far';
      return `<td class="${cls}">${d.toFixed(1)} km</td>`;
    }).join('');
    return `<tr><td>📍 ${pt.nome}</td>${cells}</tr>`;
  }).join('');

  container.innerHTML = `
<div style="margin-top:16px">
  <h4>Distâncias aos pontos turísticos</h4>
  <div class="legend-dist">
    <span class="dist-near">■ &lt; 1 km</span>
    <span class="dist-mid">■ 1–2,5 km</span>
    <span class="dist-far">■ &gt; 2,5 km</span>
  </div>
  <div class="comp-wrap" style="margin-top:8px">
    <table class="comp-table">
      <thead><tr><th>Ponto Turístico</th>${headers}</tr></thead>
      <tbody>${rowsHtml}</tbody>
    </table>
  </div>
</div>`;
}

// ============================================================
// ABA 5: ROTEIRO
// ============================================================

function renderRoteiro() {
  const container = document.getElementById('roteiro-content');
  if (!container) return;

  const rows = AppState.roteiro.map(cidade => {
    const hotelConf = cidade.hotelConfirmadoId
      ? AppState.hoteis[cidade.hotelConfirmadoId]
      : null;
    const candidatos = getHoteisCidade(cidade.id).filter(h => h.status === 'candidato');

    let hotelCell = `<span class="badge badge-vazio">⚠️ Pendente${candidatos.length ? ` (${candidatos.length} cand.)` : ''}</span>`;
    let validacao = '<span class="alerta">Sem hotel confirmado!</span>';
    let urgente = true;

    if (hotelConf) {
      hotelCell = `<span class="badge badge-confirmado">✅ ${hotelConf.nome}</span>`;
      const checkInOk  = hotelConf.checkIn  === cidade.chegada;
      const checkOutOk = hotelConf.checkOut === cidade.partida;
      if (!checkInOk || !checkOutOk) {
        validacao = `<span class="alerta">⚠️ Datas: hotel ${formatarData(hotelConf.checkIn)}→${formatarData(hotelConf.checkOut)} vs roteiro ${formatarData(cidade.chegada)}→${formatarData(cidade.partida)}</span>`;
      } else {
        validacao = '<span class="ok">✓</span>';
      }
      urgente = !checkInOk || !checkOutOk;
    }

    let total = '—';
    if (hotelConf) {
      const hospedagem = hotelConf.precoTotal || 0;
      const taxa = hotelConf.taxaMunicipal || 0;
      const caucao = hotelConf.caucao || 0;
      const compr = hospedagem + taxa + caucao;
      const partes = [formatarPreco(hospedagem)];
      if (taxa)   partes.push(`+${formatarPreco(taxa)} taxa`);
      if (caucao) partes.push(`+${formatarPreco(caucao)} caução`);
      total = partes.length > 1
        ? `<span title="Total: ${formatarPreco(compr)}">${partes.join(' ')}</span>`
        : formatarPreco(hospedagem);
    }

    return `
<tr class="${urgente ? 'row-urgente' : ''}">
  <td>${getBandeira(cidade.pais)} ${cidade.cidade}</td>
  <td>${formatarData(cidade.chegada)}</td>
  <td>${formatarData(cidade.partida)}</td>
  <td style="text-align:center">${cidade.noites}</td>
  <td>${hotelCell}</td>
  <td>${total}</td>
  <td>${validacao}</td>
</tr>`;
  }).join('');

  const confirmados = Object.values(AppState.hoteis).filter(h => h.status === 'confirmado');
  const totalHospedagem  = confirmados.reduce((s, h) => s + (h.precoTotal    || 0), 0);
  const totalTaxas       = confirmados.reduce((s, h) => s + (h.taxaMunicipal || 0), 0);
  const totalCaucao      = confirmados.reduce((s, h) => s + (h.caucao        || 0), 0);
  const totalCompr       = totalHospedagem + totalTaxas + totalCaucao;

  const pendentes = AppState.roteiro.filter(c => !c.hotelConfirmadoId).length;

  container.innerHTML = `
<div class="summary-row">
  <div class="summary-stat">
    <span class="stat-label">Hospedagem paga (Booking)</span>
    <span class="stat-value">${formatarPreco(totalHospedagem)}</span>
  </div>
  ${totalTaxas ? `
  <div class="summary-stat">
    <span class="stat-label">Taxa municipal (no hotel)</span>
    <span class="stat-value muted">${formatarPreco(totalTaxas)}</span>
  </div>` : ''}
  ${totalCaucao ? `
  <div class="summary-stat">
    <span class="stat-label">Caução total (reembolsável)</span>
    <span class="stat-value muted">${formatarPreco(totalCaucao)}</span>
  </div>` : ''}
  <div class="summary-stat ${totalCompr > 0 ? 'destaque' : ''}">
    <span class="stat-label">Total comprometido</span>
    <span class="stat-value">${formatarPreco(totalCompr)}</span>
  </div>
  <div class="summary-stat ${pendentes > 0 ? 'urgente' : ''}">
    <span class="stat-label">Cidades sem hotel</span>
    <span class="stat-value">${pendentes} / ${AppState.roteiro.length}</span>
  </div>
</div>
<div class="comp-wrap">
  <table class="roteiro-table">
    <thead>
      <tr>
        <th>Cidade</th><th>Chegada</th><th>Partida</th>
        <th>Noites</th><th>Hotel</th><th>Total</th><th>Validação</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>
</div>
<button class="btn btn-secondary" style="margin-top:16px" onclick="abrirModalSincronizar()">🔄 Re-sincronizar datas</button>`;
}

// ============================================================
// MODAIS
// ============================================================

function abrirModal(titulo, bodyHtml) {
  document.getElementById('modal-titulo').textContent = titulo;
  document.getElementById('modal-body').innerHTML = bodyHtml;
  document.getElementById('modal-overlay').classList.add('active');
}

function fecharModal() {
  document.getElementById('modal-overlay').classList.remove('active');
}

function verDetalhes(hotelId) {
  const h = AppState.hoteis[hotelId];
  if (!h) return;

  const comodHtml = COMODIDADES_KEYS.map(k =>
    `<span class="${h.comodidades?.[k] ? 'tag-sim' : 'tag-nao'}">${COMODIDADES_ICONS[k]} ${COMODIDADES_LABELS[k]}</span>`
  ).join('');

  const row = (l, v) => v ? `<tr><td class="td-label">${l}</td><td>${v}</td></tr>` : '';

  const bodyHtml = `
<div class="detalhe-hotel">
  ${h.fotos?.length ? `<div class="foto-gallery">${h.fotos.map((u,i)=>`<img src="${u}" alt="${h.nome}" loading="lazy" onerror="this.style.display='none'" onclick="abrirLightbox('${h.id}',${i})" title="Ver fotos">`).join('')}</div>` : ''}
  <div class="detalhe-header">
    <h2>${h.nome}</h2>
    <span class="badge badge-${h.status}">${h.status}</span>
  </div>
  <table class="detalhe-table">
    ${row('Cidade',       `${getBandeira(h.pais)} ${h.cidade}`)}
    ${row('Endereço',     h.endereco)}
    ${row('Coordenadas',  h.lat ? `${h.lat.toFixed(5)}, ${h.lng.toFixed(5)}` : null)}
    ${row('Check-in',    h.checkInHora  ? `${formatarData(h.checkIn)} · <strong>${h.checkInHora}</strong>`  : formatarData(h.checkIn))}
    ${row('Check-out',   h.checkOutHora ? `${formatarData(h.checkOut)} · <strong>${h.checkOutHora}</strong>` : formatarData(h.checkOut))}
    ${row('Noites', (() => { const err = validarNoites(h); return err ? `<span class="alerta">${err}</span>` : `${h.noites} noite(s)`; })())}
    ${row('Táxi gratuito', h.taxiGratuito === true ? '<span class="ok">✅ Sim</span>' : h.taxiGratuito === false ? '❌ Não incluído' : null)}
    ${row('R$ / noite',         h.precoNoite   ? formatarPreco(h.precoNoite)   : null)}
    ${row('Hospedagem (pago)', h.precoTotal   ? formatarPreco(h.precoTotal)   : null)}
    ${row('Taxa municipal',    h.taxaMunicipal? `${formatarPreco(h.taxaMunicipal)} <em class="muted">(paga no hotel)</em>` : null)}
    ${row('Caução',            h.caucao       ? `${formatarPreco(h.caucao)} <em class="muted">(reembolsável na saída)</em>` : null)}
    ${row('Total comprometido', (() => {
      const t = totalComprometido(h);
      const base = h.precoTotal || 0;
      return t > base ? `<strong>${formatarPreco(t)}</strong>` : null;
    })())}
    ${row('Nota',         h.nota ? `⭐ ${h.nota}${h.numReviews ? ` (${h.numReviews.toLocaleString('pt-BR')} av.)` : ''}` : null)}
    ${row('€ / noite',   h.precoNoiteEur != null ? formatarEur(h.precoNoiteEur) : null)}
    ${row('€ Total',     h.precoTotalEur != null ? formatarEur(h.precoTotalEur) : null)}
    ${row('Booking Ref',  h.bookingRef ? `#${h.bookingRef}` : null)}
    ${row('PIN',          h.pin)}
    ${row('URL',          h.url ? `<a href="${h.url}" target="_blank" rel="noopener">Booking.com ↗</a>` : null)}
    ${row('Cancelamento', h.cancelamento?.tipo ? renderCancelBadge(h) : null)}
    ${row('Camas',        (() => { const s = renderCamasStr(h); return s !== '—' ? s : null; })())}
    ${row('Tamanho',      h.tamanhoM2 ? `${h.tamanhoM2} m²` : null)}
    ${row('Andar',        h.andar != null ? (h.andar === 0 ? 'Térreo' : `${h.andar}º andar`) : null)}
    ${row('Recepção 24h', h.recepcao24h === true ? '<span class="ok">✅ 24 horas</span>' : h.recepcao24h === false ? '❌ Horário limitado' : null)}
    ${row('Info Check-in', h.checkInInfo || null)}
    ${row('Idiomas Staff', h.idiomasStaff || null)}
    ${row('Segurança Bairro', (() => { const s = renderSegurancaStr(h); return s !== '—' ? s : null; })())}
    ${(h.transporteProxCidade?.info || h.transporteProxCidade?.modo) ? row('🚆 Próxima cidade', `${PROX_MODO_LABEL[h.transporteProxCidade.modo] || h.transporteProxCidade.modo || ''} ${h.transporteProxCidade.info || ''}${h.transporteProxCidade.estacaoKm ? ` · ${h.transporteProxCidade.estacaoKm} km estação` : ''}`.trim()) : ''}
    ${row('Notas',        h.notas)}
    ${h.aeroporto ? row('✈️ Aeroporto', `${h.aeroporto.nome} · ${h.aeroporto.km} km`) : ''}
    ${h.aeroporto?.taxi  ? row('↳ Táxi',  h.aeroporto.taxi)  : ''}
    ${h.aeroporto?.metro ? row('↳ Metro', h.aeroporto.metro) : ''}
    ${h.aeroporto?.bus   ? row('↳ Ônibus', h.aeroporto.bus)  : ''}
    ${h.transporte?.metro?.disponivel  ? row('🚇 Metro (cidade)',  `${h.transporte.metro.linhas} · centro ${h.transporte.metro.tempoCentro}`) : ''}
    ${h.transporte?.onibus?.disponivel ? row('🚌 Ônibus (cidade)', h.transporte.onibus.info || 'disponível') : ''}
    ${h.bairro ? row('Bairro', h.bairro) : ''}
  </table>
  <h4>Comodidades</h4>
  <div class="tags-row">${comodHtml}</div>
  ${h.reviewAnalysis?.alertas?.length ? `<div class="alerta" style="margin:8px 0;padding:8px;border-radius:6px">${h.reviewAnalysis.alertas.map(a=>`⚠️ ${a}`).join('<br>')}</div>` : ''}
  <p style="margin:4px 0 8px"><small>${(() => { const c = getConfiabilidadeLabel(h.numReviews); return `<span class="${c.cls}">Confiabilidade dos reviews: ${c.txt}</span>`; })()}</small></p>
  ${h.reviews?.positivo?.length ? `<h4>Pontos positivos</h4><ul>${h.reviews.positivo.map(r=>`<li>👍 ${r}</li>`).join('')}</ul>` : ''}
  ${h.reviews?.negativo?.length ? `<h4>Pontos negativos</h4><ul>${h.reviews.negativo.map(r=>`<li>👎 ${r}</li>`).join('')}</ul>` : ''}
  ${h.status !== 'confirmado' ? `
    <div style="margin-top:16px;display:flex;gap:8px">
      <button class="btn btn-success" onclick="confirmarHotel('${h.id}','${h.cidadeId}');fecharModal()">✅ Confirmar como definitivo</button>
      <button class="btn btn-danger"  onclick="removerHotel('${h.id}');fecharModal()">🗑 Remover</button>
    </div>` : ''}
</div>`;

  abrirModal('Detalhes do Hotel', bodyHtml);
}

function abrirAdicionarHotel(cidadeId) {
  switchTab('adicionar');
  const sel = document.getElementById('form-cidade');
  if (sel) sel.value = cidadeId;
}

function abrirModalSincronizar() {
  const inputsHtml = AppState.roteiro.map(c => `
<div class="sync-row">
  <label>${getBandeira(c.pais)} <strong>${c.cidade}</strong></label>
  <input type="date" id="sync-ch-${c.id}" value="${c.chegada}">
  <span>→</span>
  <input type="date" id="sync-pt-${c.id}" value="${c.partida}">
</div>`).join('');

  abrirModal('🔄 Re-sincronizar Datas', `
<p style="margin-bottom:16px;color:var(--muted)">Ajuste chegada e partida por cidade. Afeta validações no Roteiro.</p>
<div class="sync-grid">${inputsHtml}</div>
<button class="btn btn-primary" style="margin-top:16px" onclick="salvarSincronizar()">💾 Salvar</button>`);
}

function salvarSincronizar() {
  AppState.roteiro.forEach(c => {
    const chegada = document.getElementById(`sync-ch-${c.id}`)?.value;
    const partida  = document.getElementById(`sync-pt-${c.id}`)?.value;
    if (chegada) c.chegada = chegada;
    if (partida)  c.partida  = partida;
    if (chegada && partida) {
      const diff = (new Date(partida) - new Date(chegada)) / 86400000;
      c.noites = Math.max(0, Math.round(diff));
    }
  });
  saveState();
  fecharModal();
  renderRoteiro();
  showToast('Datas atualizadas!');
}

// ============================================================
// AÇÕES DE HOTÉIS
// ============================================================

function confirmarHotel(hotelId, cidadeId) {
  // Remove confirmação anterior na mesma cidade
  Object.values(AppState.hoteis).forEach(h => {
    if (h.cidadeId === cidadeId && h.status === 'confirmado') h.status = 'candidato';
  });
  // Confirma o hotel escolhido
  const hotel = AppState.hoteis[hotelId];
  if (!hotel) return;
  hotel.status = 'confirmado';
  // Atualiza roteiro
  const cidade = getCidade(cidadeId);
  if (cidade) cidade.hotelConfirmadoId = hotelId;
  saveState();
  renderPainel();
  showToast(`"${hotel.nome}" confirmado!`);
}

function removerHotel(hotelId) {
  const hotel = AppState.hoteis[hotelId];
  if (!hotel) return;
  if (!confirm(`Remover "${hotel.nome}"?`)) return;
  // Limpa referência no roteiro se era o confirmado
  const cidade = getCidade(hotel.cidadeId);
  if (cidade && cidade.hotelConfirmadoId === hotelId) {
    cidade.hotelConfirmadoId = null;
  }
  delete AppState.hoteis[hotelId];
  saveState();
  renderPainel();
  showToast('Hotel removido.');
}

// ============================================================
// INICIALIZAÇÃO
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  initState();

  // Abas principais
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Sub-abas (Adicionar)
  document.querySelectorAll('.sub-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchSubAba(btn.dataset.subTab));
  });

  // Modal
  document.getElementById('modal-close')?.addEventListener('click', fecharModal);
  document.getElementById('modal-overlay')?.addEventListener('click', e => {
    if (e.target.id === 'modal-overlay') fecharModal();
  });

  // Lightbox
  document.getElementById('lightbox-close')?.addEventListener('click', fecharLightbox);
  document.getElementById('lightbox-overlay')?.addEventListener('click', e => {
    if (e.target.id === 'lightbox-overlay') fecharLightbox();
  });
  document.getElementById('lightbox-prev')?.addEventListener('click', e => {
    e.stopPropagation();
    const f = _lbFotos();
    _lbIdx = (_lbIdx - 1 + f.length) % f.length;
    _lbRender();
  });
  document.getElementById('lightbox-next')?.addEventListener('click', e => {
    e.stopPropagation();
    const f = _lbFotos();
    _lbIdx = (_lbIdx + 1) % f.length;
    _lbRender();
  });
  document.addEventListener('keydown', e => {
    const lb = document.getElementById('lightbox-overlay');
    if (!lb?.classList.contains('active')) return;
    if (e.key === 'Escape')      fecharLightbox();
    if (e.key === 'ArrowLeft')  { const f = _lbFotos(); _lbIdx = (_lbIdx - 1 + f.length) % f.length; _lbRender(); }
    if (e.key === 'ArrowRight') { const f = _lbFotos(); _lbIdx = (_lbIdx + 1) % f.length; _lbRender(); }
  });

  // Seletor de cidade (Comparar)
  document.getElementById('comp-cidade-sel')?.addEventListener('change', e => {
    if (e.target.value) renderTabelaComparacao(e.target.value);
  });

  // Seletor de cidade (Mapa)
  document.getElementById('map-cidade-sel')?.addEventListener('change', e => {
    if (e.target.value) mostrarMapaCidade(e.target.value);
  });

  // Botões
  document.getElementById('btn-parsear')?.addEventListener('click', parsearHTML);
  document.getElementById('btn-salvar-manual')?.addEventListener('click', salvarHotelManual);
  document.getElementById('btn-geocodar')?.addEventListener('click', geocodarFormulario);

  // Botão medir rota a pé
  document.getElementById('btn-medir-rota')?.addEventListener('click', () => {
    const btn    = document.getElementById('btn-medir-rota');
    const status = document.getElementById('medir-status');

    if (_medirAtivo) {
      _resetMedir();
      return;
    }

    _medirAtivo = true;
    btn.textContent = '✕ Cancelar medição';
    btn.classList.add('ativo');
    status.style.display = 'flex';

    iniciarMedirRota(
      // onStatus
      (html) => {
        status.style.display = 'flex';
        status.innerHTML = html;
      },
      // onResult
      (result) => {
        _medirAtivo = false;
        btn.textContent = '📏 Medir rota a pé';
        btn.classList.remove('ativo');
        const km  = result.distKm.toFixed(2).replace('.', ',');
        const min = result.durationMin;
        status.innerHTML = `
          🚶 <strong>${km} km</strong> · ~<strong>${min} min</strong> caminhando
          <button class="btn btn-xs" onclick="_resetMedir()" style="margin-left:8px">✕ Limpar</button>`;
      },
      // onError
      (msg) => {
        _medirAtivo = false;
        btn.textContent = '📏 Medir rota a pé';
        btn.classList.remove('ativo');
        status.innerHTML = `❌ ${msg}`;
      }
    );
  });

  // Render inicial
  switchTab('painel');
});
