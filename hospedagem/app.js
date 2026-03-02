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

// ============================================================
// ESTADO / PERSISTÊNCIA
// ============================================================

function initState() {
  // Carrega hotéis do localStorage
  try {
    const raw = localStorage.getItem(STORAGE_HOTEIS);
    if (raw) AppState.hoteis = JSON.parse(raw);
  } catch (_) {}

  // Seed hotéis confirmados se ainda não presentes
  HOTEIS_SEED.forEach(h => {
    if (!AppState.hoteis[h.id]) AppState.hoteis[h.id] = { ...h };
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
  if (val === null || val === undefined) return '—';
  return '€ ' + Number(val).toFixed(2).replace('.', ',');
}

function getBandeira(pais) {
  return { Portugal: '🇵🇹', Espanha: '🇪🇸', Itália: '🇮🇹' }[pais] || '🌍';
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

  return `
<div class="hotel-mini-card ${hotel.status}">
  <div class="hotel-mini-header">
    <span class="hotel-mini-nome">${hotel.nome}</span>
    <span class="badge badge-${hotel.status}">${hotel.status === 'confirmado' ? '✅' : '🔍'}</span>
  </div>
  ${hotel.nota ? `<div class="hotel-mini-meta">⭐ ${hotel.nota}${hotel.numReviews ? ` <small>(${hotel.numReviews} av.)</small>` : ''}</div>` : ''}
  <div class="hotel-mini-meta muted">
    ${hotel.precoNoite ? formatarPreco(hotel.precoNoite) + '/noite' : ''}
    ${hotel.precoTotal ? ` · Total: ${formatarPreco(hotel.precoTotal)}` : ''}
    ${hotel.taxaMunicipal ? ` + ${formatarPreco(hotel.taxaMunicipal)} taxa` : ''}
  </div>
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
    ${row('Nome',       data.nome      || '<em class="muted">não encontrado</em>')}
    ${row('Endereço',   data.endereco  || '<em class="muted">não encontrado</em>')}
    ${row('Nota',       data.nota      || '<em class="muted">não encontrado</em>')}
    ${row('Avaliações', data.numReviews ? data.numReviews.toLocaleString('pt-BR') + ' avaliações' : '<em class="muted">não encontrado</em>')}
    ${row('Preço total',data.precoTotal ? formatarPreco(data.precoTotal) : '<em class="muted">não encontrado</em>')}
    ${row('Preço/noite',data.precoNoite ? formatarPreco(data.precoNoite) : '<em class="muted">não encontrado</em>')}
    ${row('Coordenadas',data.lat       ? `${data.lat.toFixed(5)}, ${data.lng.toFixed(5)}` : '<em class="muted">não encontrado</em>')}
  </table>
  <h5>Comodidades detectadas</h5>
  <div class="tags-row">${comodHtml}</div>
  ${data.reviews.positivo.length ? `<h5>Positivos</h5><ul>${data.reviews.positivo.slice(0,3).map(r=>`<li>👍 ${r}</li>`).join('')}</ul>` : ''}
  ${data.reviews.negativo.length ? `<h5>Negativos</h5><ul>${data.reviews.negativo.slice(0,3).map(r=>`<li>👎 ${r}</li>`).join('')}</ul>` : ''}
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
    checkOut: cidade.partida,
    taxaMunicipal: 0,
    caucao: 0,
    comodidades: data.comodidades,
    reviews: data.reviews,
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
    { label: '€ / noite',        fn: h => h.precoNoite ? formatarPreco(h.precoNoite) : '—' },
    { label: 'Total',             fn: h => h.precoTotal ? formatarPreco(h.precoTotal) : '—' },
    { label: 'Taxa Municipal',    fn: h => h.taxaMunicipal ? formatarPreco(h.taxaMunicipal) : '—' },
    { label: 'Caução',            fn: h => h.caucao ? formatarPreco(h.caucao) : '—' },
    { label: 'Nota',              fn: h => h.nota ? `⭐ ${h.nota}` : '—' },
    { label: 'Avaliações',        fn: h => h.numReviews ? h.numReviews.toLocaleString('pt-BR') : '—' },
    { label: 'Check-in',         fn: h => formatarData(h.checkIn) },
    { label: 'Check-out',        fn: h => formatarData(h.checkOut) },
    { sep: '🛏️ Comodidades' },
    ...COMODIDADES_KEYS.map(k => ({
      label: `${COMODIDADES_ICONS[k]} ${COMODIDADES_LABELS[k]}`,
      fn: h => h.comodidades?.[k] ? '<span class="sim">✅</span>' : '<span class="nao">❌</span>'
    })),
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

  const hoteis = getHoteisCidade(cidadeId);

  if (!leafletMap) {
    initMap('map-container', cidade.centroLat, cidade.centroLng, 14);
  } else {
    leafletMap.invalidateSize();
    clearMarkers();
    leafletMap.setView([cidade.centroLat, cidade.centroLng], 14);
  }

  // Marcadores hotéis
  hoteis.forEach(h => {
    if (h.lat && h.lng) {
      const info = [
        h.precoNoite ? formatarPreco(h.precoNoite) + '/noite' : '',
        h.nota ? `⭐ ${h.nota}` : '',
      ].filter(Boolean).join(' · ');
      addMarkerHotel(h.lat, h.lng, h.nome, h.status, info);
    }
  });

  // Marcadores pontos turísticos
  (cidade.pontosTuristicos || []).forEach(pt => {
    addMarkerPonto(pt.lat, pt.lng, pt.nome);
  });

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

    const total = hotelConf
      ? formatarPreco((hotelConf.precoTotal || 0) + (hotelConf.taxaMunicipal || 0))
      : '—';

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

  const totalPago = Object.values(AppState.hoteis)
    .filter(h => h.status === 'confirmado')
    .reduce((s, h) => s + (h.precoTotal || 0) + (h.taxaMunicipal || 0), 0);

  const pendentes = AppState.roteiro.filter(c => !c.hotelConfirmadoId).length;

  container.innerHTML = `
<div class="summary-row">
  <div class="summary-stat">
    <span class="stat-label">Total hospedagem confirmada</span>
    <span class="stat-value">${formatarPreco(totalPago)}</span>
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
  <div class="detalhe-header">
    <h2>${h.nome}</h2>
    <span class="badge badge-${h.status}">${h.status}</span>
  </div>
  <table class="detalhe-table">
    ${row('Cidade',       `${getBandeira(h.pais)} ${h.cidade}`)}
    ${row('Endereço',     h.endereco)}
    ${row('Coordenadas',  h.lat ? `${h.lat.toFixed(5)}, ${h.lng.toFixed(5)}` : null)}
    ${row('Check-in',    formatarData(h.checkIn))}
    ${row('Check-out',   formatarData(h.checkOut))}
    ${row('Noites',       String(h.noites))}
    ${row('€ / noite',    h.precoNoite ? formatarPreco(h.precoNoite) : null)}
    ${row('Total',        h.precoTotal ? formatarPreco(h.precoTotal) : null)}
    ${row('Taxa municipal', h.taxaMunicipal ? formatarPreco(h.taxaMunicipal) : null)}
    ${row('Caução',       h.caucao ? formatarPreco(h.caucao) : null)}
    ${row('Nota',         h.nota ? `⭐ ${h.nota}${h.numReviews ? ` (${h.numReviews.toLocaleString('pt-BR')} av.)` : ''}` : null)}
    ${row('Booking Ref',  h.bookingRef ? `#${h.bookingRef}` : null)}
    ${row('PIN',          h.pin)}
    ${row('Notas',        h.notas)}
  </table>
  <h4>Comodidades</h4>
  <div class="tags-row">${comodHtml}</div>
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

  // Render inicial
  switchTab('painel');
});
