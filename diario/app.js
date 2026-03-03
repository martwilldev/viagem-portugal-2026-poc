// ============================================================
// app.js — Diário de Bordo: Europa Abril 2026
// Lógica de abas, renderização, localStorage
// Prefix localStorage: diario2026_
// ============================================================

const LS_PREFIX = 'diario2026_';

// ── Estado ──────────────────────────────────────────────────

let diaAtivo = 1;        // Dia selecionado na aba Dia
let mapaIniciado = false;
let anotacaoNota = 1;    // Dia selecionado na sub-aba de notas
let avaliRating = 0;     // Estrelas selecionadas no form de avaliação

// ── Helpers ─────────────────────────────────────────────────

function ls(key, val) {
  if (val === undefined) {
    try { return JSON.parse(localStorage.getItem(LS_PREFIX + key)); } catch { return null; }
  } else {
    localStorage.setItem(LS_PREFIX + key, JSON.stringify(val));
  }
}

function showToast(msg, ms = 2200) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), ms);
}

// Formata data ISO para exibição: '2026-04-08' → 'qua, 8 abr'
function fmtData(iso) {
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' });
}

// Diferença em dias entre duas datas ISO (a - b)
function diffDias(isoA, isoB) {
  const a = new Date(isoA + 'T12:00:00');
  const b = new Date(isoB + 'T12:00:00');
  return Math.round((a - b) / 86400000);
}

// Data de hoje como ISO (YYYY-MM-DD)
function hoje() {
  return new Date().toISOString().split('T')[0];
}

// Cor da cidade pelo cidadeId
function corCidade(cidadeId) {
  const c = CIDADES[cidadeId];
  return c ? c.cor : '#718096';
}

// ── Tabs ────────────────────────────────────────────────────

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-section').forEach(s => s.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + tab).classList.add('active');

    if (tab === 'mapa' && !mapaIniciado) {
      renderMapa(diaAtivo);
      mapaIniciado = true;
    } else if (tab === 'mapa') {
      renderMapa(diaAtivo);
    }
  });
});

// Sub-tabs (anotações)
document.querySelectorAll('.sub-tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const sub = btn.dataset.subTab;
    btn.closest('.sub-tabs').querySelectorAll('.sub-tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.sub-tab-content').forEach(s => s.classList.remove('active'));
    document.getElementById('subTab-' + sub).classList.add('active');
  });
});

// ── Navegação para aba Dia ───────────────────────────────────

function irParaDia(numeroDia) {
  diaAtivo = numeroDia;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-section').forEach(s => s.classList.remove('active'));
  document.querySelector('[data-tab="dia"]').classList.add('active');
  document.getElementById('tab-dia').classList.add('active');
  renderDia(numeroDia);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── ABA HOJE ─────────────────────────────────────────────────

function renderHoje() {
  const container = document.getElementById('hoje-content');
  const dataHoje  = hoje();
  const inicio    = METADADOS.dataInicio;
  const fim       = METADADOS.dataFim;

  let html = '';

  // ─ Antes da viagem ─
  if (dataHoje < inicio) {
    const diasRestantes = diffDias(inicio, dataHoje);
    html += `
      <div class="countdown-card">
        <div class="countdown-numero">${diasRestantes}</div>
        <div class="countdown-label">dias para a viagem!</div>
        <div class="countdown-sub">Partida: ${fmtData(inicio)} · Retorno: ${fmtData(fim)}</div>
      </div>`;

    // Resumo do dia 1
    const dia1 = DIAS[0];
    html += renderCardDiaSummary(dia1, 'Prévia do Dia 1');
    html += renderPendentes();

  // ─ Durante a viagem ─
  } else if (dataHoje <= fim) {
    const numeroDia = diffDias(dataHoje, inicio) + 1;
    const dia = DIAS.find(d => d.dia === numeroDia);

    if (!dia) {
      html += `<p class="empty-msg">Dia não encontrado no roteiro.</p>`;
    } else {
      html += `
        <div class="countdown-card" style="background: linear-gradient(135deg, ${corCidade(dia.cidadeId)} 0%, ${corCidade(dia.cidadeId)}cc 100%);">
          <div class="countdown-numero">Dia ${dia.dia}</div>
          <div class="countdown-label">${dia.cidade} ${dia.bandeira}</div>
          <div class="countdown-sub">${fmtData(dia.data)} · ${dia.diaSemana}</div>
        </div>`;
      html += renderDiaCompleto(dia);
    }

  // ─ Após a viagem ─
  } else {
    const diasPassados = diffDias(dataHoje, fim);
    html += `
      <div class="countdown-card" style="background: linear-gradient(135deg, #2d3748 0%, #4a5568 100%);">
        <div class="countdown-numero">${diasPassados}</div>
        <div class="countdown-label">dias desde o fim da viagem</div>
        <div class="countdown-sub">Europa Abril 2026 — ${fmtData(inicio)} a ${fmtData(fim)}</div>
      </div>`;
    html += `
      <div class="hoje-dia-card">
        <div class="dia-section-body" style="padding:20px">
          <p style="font-size:1rem;margin-bottom:12px">Que viagem incrível! Reviva os momentos na aba <strong>Timeline</strong>.</p>
          <button class="btn btn-primary" onclick="
            document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
            document.querySelectorAll('.tab-section').forEach(s=>s.classList.remove('active'));
            document.querySelector('[data-tab=timeline]').classList.add('active');
            document.getElementById('tab-timeline').classList.add('active');
            renderTimeline();
          ">📅 Ver Timeline completa</button>
        </div>
      </div>`;
  }

  container.innerHTML = html;

  // Bind botão "Ver detalhes completos"
  const btnDetalhes = container.querySelector('#btn-hoje-detalhes');
  if (btnDetalhes) {
    btnDetalhes.addEventListener('click', () => irParaDia(parseInt(btnDetalhes.dataset.dia)));
  }
}

function renderPendentes() {
  const pendentes = [
    'Hospedagem Lisboa 1ª noite',
    'Voo MAD→FCO (12/abr)',
    'Voo MIL→LIS (18/abr noite)',
    'Voo LIS→Origem (20/abr 11:00)',
    'Trem Roma→Florença (15/abr)',
    'Trem Florença→Veneza (17/abr 06:30)',
    'Trens VCE→VRN e VRN→MIL',
    'Ingressos Coliseu guiado (13/abr) — Civitatis',
    'Ingressos Vaticanos guiado (14/abr) — Civitatis',
    'Hospedagem Florença',
    'Hospedagem Milão',
    'Hospedagem Lisboa 2ª estadia',
    'Seguro viagem Schengen',
  ];
  return `
    <div class="alerta-card">
      <h4>⚠️ Pendentes antes da viagem</h4>
      <ul>
        ${pendentes.map(p => `<li>${p}</li>`).join('')}
      </ul>
    </div>`;
}

function renderCardDiaSummary(dia, titulo) {
  const cor = corCidade(dia.cidadeId);
  return `
    <div class="hoje-dia-card">
      <div class="hoje-dia-header">
        <div class="hoje-dia-numero" style="background:${cor}">${dia.dia}</div>
        <div class="hoje-dia-info">
          <h2>${titulo || dia.cidade} ${dia.bandeira}</h2>
          <p>${fmtData(dia.data)} · ${dia.diaSemana}</p>
        </div>
      </div>
      <div class="dia-section-body">
        <p style="font-size:0.9rem;margin-bottom:12px">${dia.resumo || ''}</p>
        <button class="btn btn-primary btn-sm" id="btn-hoje-detalhes" data-dia="${dia.dia}">
          📖 Ver detalhes completos
        </button>
      </div>
    </div>`;
}

function renderDiaCompleto(dia) {
  let html = '';

  // Atividades do dia
  html += `
    <div class="hoje-dia-card">
      <div class="hoje-dia-header">
        <div class="hoje-dia-numero" style="background:${corCidade(dia.cidadeId)}">${dia.dia}</div>
        <div class="hoje-dia-info">
          <h2>${dia.cidade} ${dia.bandeira}</h2>
          <p>${fmtData(dia.data)} · ${dia.diaSemana}</p>
        </div>
        <button class="btn btn-sm btn-primary" style="margin-left:auto"
          onclick="irParaDia(${dia.dia})">📖 Detalhes</button>
      </div>
      <div class="dia-section-body">
        <p style="font-size:0.9rem;color:var(--muted);margin-bottom:14px">${dia.resumo}</p>
        ${renderAtividadesHtml(dia.atividades)}
      </div>
    </div>`;

  // Alertas urgentes
  if (dia.alertas && dia.alertas.length) {
    html += `
      <div class="alerta-card">
        <h4>🚨 Alertas do dia</h4>
        <ul>${dia.alertas.map(a => `<li>${a}</li>`).join('')}</ul>
      </div>`;
  }

  // Dress code
  if (dia.dresscode && (dia.dresscode.geral || dia.dresscode.alertas?.length)) {
    html += renderDresscodeCard(dia.dresscode);
  }

  // Ingressos
  if (dia.ingressos && dia.ingressos.length) {
    html += `
      <div class="dia-section">
        <div class="dia-section-header">🎫 Ingressos / Reservas</div>
        <div class="dia-section-body">${renderIngresosHtml(dia.ingressos)}</div>
      </div>`;
  }

  return html;
}

// ── ABA TIMELINE ─────────────────────────────────────────────

function renderTimeline() {
  const container = document.getElementById('timeline-content');
  const dataHoje  = hoje();

  // Agrupar por cidade
  const grupos = [];
  let cidadeAtual = null;
  for (const dia of DIAS) {
    if (dia.cidadeId !== cidadeAtual) {
      cidadeAtual = dia.cidadeId;
      grupos.push({ cidadeId: dia.cidadeId, cidade: CIDADES[dia.cidadeId], dias: [] });
    }
    grupos[grupos.length - 1].dias.push(dia);
  }

  let html = '<div class="timeline-container">';

  for (const grupo of grupos) {
    const cidade = grupo.cidade;
    const cor    = cidade ? cidade.cor : '#718096';
    const diasStr = grupo.dias.map(d => fmtData(d.data)).join(' · ');
    html += `
      <div class="timeline-cidade-header" style="background:${cor}">
        ${cidade ? cidade.nome : grupo.cidadeId} ${grupo.dias[0].bandeira}
        <span>${diasStr}</span>
      </div>
      <div class="timeline-dias">`;

    for (const dia of grupo.dias) {
      const eHoje    = dia.data === dataHoje;
      const jaPAssou = dia.data < dataHoje;
      const badges   = [];
      if (dia.ingressos?.some(i => !i.confirmado)) badges.push(`<span class="badge badge-urgente">🎫 pendente</span>`);
      if (dia.ingressos?.some(i => i.confirmado))  badges.push(`<span class="badge badge-confirmado">✅ ingresso</span>`);
      if (dia.hotel?.checkin)  badges.push(`<span class="badge badge-pendente">check-in</span>`);
      if (dia.hotel?.checkout) badges.push(`<span class="badge badge-pendente">checkout</span>`);
      if (eHoje) badges.push(`<span class="badge badge-confirmado">HOJE</span>`);

      const atMeta = dia.atividades?.[0]?.descricao || dia.resumo?.slice(0, 60) + '…' || '';

      html += `
        <div class="timeline-dia-card${eHoje ? ' hoje' : ''}"
             onclick="irParaDia(${dia.dia})">
          <div class="tl-dia-numero" style="background:${cor}${jaPAssou ? '99' : ''}">
            ${dia.dia}
          </div>
          <div class="tl-dia-content">
            <div class="tl-dia-titulo">${dia.diaSemana}, ${fmtData(dia.data)}</div>
            <div class="tl-dia-meta">${atMeta}</div>
          </div>
          <div class="tl-dia-badges">${badges.join('')}</div>
        </div>`;
    }
    html += '</div>';
  }

  html += '</div>';
  container.innerHTML = html;
}

// ── ABA DIA ──────────────────────────────────────────────────

function renderDia(numeroDia) {
  const dia = DIAS.find(d => d.dia === numeroDia);
  if (!dia) return;
  diaAtivo = numeroDia;

  // Atualizar seletor
  const sel = document.getElementById('dia-select');
  if (sel) sel.value = numeroDia;

  // Botões de navegação
  document.getElementById('btn-dia-prev').disabled = numeroDia <= 1;
  document.getElementById('btn-dia-next').disabled = numeroDia >= METADADOS.totalDias;

  const container = document.getElementById('dia-content');
  const cor = corCidade(dia.cidadeId);

  let html = `<div class="dia-container">`;

  // ─ Header do dia ─
  html += `
    <div class="dia-header-card">
      <div class="dia-header-top">
        <div class="dia-numero-badge" style="background:${cor}">${dia.dia}</div>
        <div class="dia-header-info">
          <h2>${dia.cidade} ${dia.bandeira} &nbsp;<small style="font-weight:400;color:var(--muted)">${dia.pais}</small></h2>
          <p>${dia.diaSemana}, ${fmtData(dia.data)}
            ${dia.hotel?.checkin  ? ' · <span class="badge badge-pendente">check-in</span>'  : ''}
            ${dia.hotel?.checkout ? ' · <span class="badge badge-pendente">checkout</span>' : ''}
            ${dia.hotel?.nome && dia.hotel.nome !== 'A definir' ? ` · 🏨 ${dia.hotel.nome}` : ''}
          </p>
        </div>
      </div>
      <div class="dia-resumo-text">${dia.resumo || ''}</div>
    </div>`;

  // ─ Alertas ─
  if (dia.alertas?.length) {
    html += `
      <div class="dia-section">
        <div class="dia-section-header">🚨 Alertas do dia</div>
        <div class="dia-section-body">
          ${dia.alertas.map(a => `<div class="alerta-item">${a}</div>`).join('')}
        </div>
      </div>`;
  }

  // ─ Atividades ─
  if (dia.atividades?.length) {
    html += `
      <div class="dia-section">
        <div class="dia-section-header">🗓️ Atividades do dia</div>
        <div class="dia-section-body">
          ${renderAtividadesHtml(dia.atividades)}
        </div>
      </div>`;
  }

  // ─ Dress code ─
  if (dia.dresscode?.geral || dia.dresscode?.alertas?.length) {
    html += `
      <div class="dia-section">
        <div class="dia-section-header">👗 Dress Code</div>
        <div class="dia-section-body">
          ${renderDresscodeCard(dia.dresscode, true)}
        </div>
      </div>`;
  }

  // ─ Ingressos ─
  if (dia.ingressos?.length) {
    html += `
      <div class="dia-section">
        <div class="dia-section-header">🎫 Ingressos / Reservas</div>
        <div class="dia-section-body">
          ${renderIngresosHtml(dia.ingressos)}
        </div>
      </div>`;
  }

  // ─ Restaurantes ─
  if (dia.restaurantes?.length) {
    html += `
      <div class="dia-section">
        <div class="dia-section-header">🍽️ Restaurantes sugeridos</div>
        <div class="dia-section-body">
          <div class="restaurante-grid">
            ${dia.restaurantes.map(r => `
              <div class="restaurante-card">
                <div class="restaurante-nome">${r.nome}</div>
                <div class="restaurante-meta">${r.tipo} &nbsp;·&nbsp; <strong>${r.preco}</strong></div>
                ${r.endereco ? `<div class="restaurante-meta">📍 ${r.endereco}</div>` : ''}
                ${r.nota     ? `<div class="restaurante-nota">${r.nota}</div>` : ''}
                ${r.reserva  ? `<span class="restaurante-reserva">📞 Reservar</span>` : ''}
              </div>`).join('')}
          </div>
        </div>
      </div>`;
  }

  // ─ Transporte ─
  if (dia.transporte?.opcoes?.length) {
    html += `
      <div class="dia-section">
        <div class="dia-section-header">🚇 Transporte</div>
        <div class="dia-section-body">
          ${dia.transporte.descricao ? `<p style="font-size:0.9rem;margin-bottom:10px">${dia.transporte.descricao}</p>` : ''}
          <ul class="transporte-opcoes">
            ${dia.transporte.opcoes.map(o => `<li>${o}</li>`).join('')}
          </ul>
        </div>
      </div>`;
  }

  // ─ Plano B ─
  if (dia.planoB?.length) {
    html += `
      <div class="dia-section">
        <div class="dia-section-header">🔄 Plano B</div>
        <div class="dia-section-body">
          ${dia.planoB.map(p => `
            <div class="planob-item">
              <div class="planob-situacao">Se: ${p.situacao}</div>
              <div class="planob-alt">→ ${p.alternativa}</div>
            </div>`).join('')}
        </div>
      </div>`;
  }

  // ─ Dicas ─
  if (dia.dicas?.length) {
    html += `
      <div class="dia-section">
        <div class="dia-section-header">💡 Dicas do dia</div>
        <div class="dia-section-body">
          ${dia.dicas.map(d => `<div class="dica-item">💡 ${d}</div>`).join('')}
        </div>
      </div>`;
  }

  // ─ Guia da cidade ─
  const cidade = CIDADES[dia.cidadeId];
  if (cidade) {
    html += `
      <div class="dia-section">
        <div class="dia-section-header" style="color:${cor}">
          📚 Guia rápido: ${cidade.nome}
        </div>
        <div class="dia-section-body">
          <div class="cidade-guia-grid">
            ${cidade.emergencias ? `
              <div class="cidade-guia-card">
                <h4>🚨 Emergências</h4>
                <p>Polícia: <strong>${cidade.emergencias.policia}</strong></p>
                <p>Ambulância: <strong>${cidade.emergencias.ambulancia}</strong></p>
                ${cidade.emergencias.hospital ? `<p style="font-size:0.82rem;margin-top:4px">${cidade.emergencias.hospital}</p>` : ''}
                ${cidade.emergencias.consuladoBR ? `<p style="font-size:0.82rem">${cidade.emergencias.consuladoBR}</p>` : ''}
              </div>` : ''}
            ${cidade.transporte ? `
              <div class="cidade-guia-card">
                <h4>🚇 Transporte</h4>
                ${cidade.transporte.metro ? `<p>🚇 ${cidade.transporte.metro}</p>` : ''}
                ${cidade.transporte.taxi  ? `<p>🚕 ${cidade.transporte.taxi}</p>`  : ''}
                ${cidade.transporte.app   ? `<p>📱 Apps: ${cidade.transporte.app}</p>` : ''}
              </div>` : ''}
            ${cidade.dinheiro ? `
              <div class="cidade-guia-card">
                <h4>💶 Dinheiro</h4>
                ${cidade.dinheiro.gorjetaRestaurante ? `<p>Gorjeta: ${cidade.dinheiro.gorjetaRestaurante}</p>` : ''}
                ${cidade.dinheiro.atm ? `<p>ATM: ${cidade.dinheiro.atm}</p>` : ''}
              </div>` : ''}
            ${cidade.idioma?.frasesUteis?.length ? `
              <div class="cidade-guia-card">
                <h4>🗣️ Frases úteis</h4>
                <ul>${cidade.idioma.frasesUteis.map(f => `<li>${f}</li>`).join('')}</ul>
              </div>` : ''}
            ${cidade.seguranca ? `
              <div class="cidade-guia-card">
                <h4>🔐 Segurança</h4>
                <p>${cidade.seguranca}</p>
              </div>` : ''}
          </div>
        </div>
      </div>`;
  }

  html += '</div>';
  container.innerHTML = html;
}

// ── Helpers de renderização ──────────────────────────────────

function renderAtividadesHtml(atividades) {
  if (!atividades?.length) return '';
  return `
    <ul class="atividades-list">
      ${atividades.map(a => `
        <li class="atividade-item">
          <span class="atividade-hora">${a.hora || ''}</span>
          <span class="atividade-dot ${a.tipo || 'passeio'}"></span>
          <span class="atividade-desc">${a.descricao}</span>
        </li>`).join('')}
    </ul>`;
}

function renderDresscodeCard(dc, semWrapper = false) {
  let html = '';
  if (dc.geral)  html += `<div class="dresscode-geral">👗 ${dc.geral}</div>`;
  if (dc.alertas?.length) {
    html += dc.alertas.map(a => `
      <div class="dresscode-alerta">⚠️ <span>${a}</span></div>`).join('');
  }
  return semWrapper ? html : `<div class="dia-section"><div class="dia-section-header">👗 Dress Code</div><div class="dia-section-body">${html}</div></div>`;
}

function renderIngresosHtml(ingressos) {
  return ingressos.map(ing => {
    const classe = ing.confirmado ? 'confirmado' : (ing.alerta ? 'urgente' : '');
    return `
      <div class="ingresso-card ${classe}">
        <div class="ingresso-header">
          <span class="ingresso-nome">${ing.nome}</span>
          ${ing.confirmado
            ? `<span class="badge badge-confirmado">✅ Confirmado</span>`
            : `<span class="badge badge-urgente">⚠️ Pendente</span>`}
        </div>
        <div class="ingresso-meta">
          ${ing.hora  ? `🕐 ${ing.hora}` : ''}
          ${ing.local ? ` · 📍 ${ing.local}` : ''}
          ${ing.codigo && ing.codigo !== 'CIV-PENDENTE' ? ` · Cód: <strong>${ing.codigo}</strong>` : ''}
        </div>
        ${ing.alerta ? `<div class="ingresso-alerta">⚠️ ${ing.alerta}</div>` : ''}
      </div>`;
  }).join('');
}

// ── ABA MAPA ─────────────────────────────────────────────────

function renderMapa(numeroDia) {
  const dia = DIAS.find(d => d.dia === numeroDia);
  if (!dia || !dia.lat) return;

  initMap('mapa-container', dia.lat, dia.lng, dia.zoom || 14);

  if (dia.pontos?.length) {
    dia.pontos.forEach(p => addMarkerPonto(p));
    if (dia.pontos.length > 1) fitMapToMarkers();
  }

  renderTransportePanel(numeroDia);
}

function renderTransportePanel(numeroDia) {
  const panel  = document.getElementById('mapa-transporte-panel');
  const status = document.getElementById('mapa-rota-status');
  if (!panel || !status) return;

  // Limpa rota anterior e status
  if (typeof clearRotaDesenho === 'function') clearRotaDesenho();
  status.textContent = '';
  status.className   = '';

  const dia = DIAS.find(d => d.dia === numeroDia);
  const rotas = (typeof ROTAS !== 'undefined') ? ROTAS[numeroDia] : null;
  const pontosValidos = (dia?.pontos || []).filter(p => p.lat && p.lng);

  if (!dia?.atividades?.length && pontosValidos.length < 2 && (!rotas || !rotas.length)) {
    panel.innerHTML = '<p class="empty-msg" style="margin-top:14px">Sem rota cadastrada para este dia.</p>';
    return;
  }

  let html = '';

  // ── Seção A: Horários do dia ──
  if (dia?.atividades?.length) {
    html += `
      <div class="rota-trecho">
        <div class="rota-trecho-header">📅 Horários do dia</div>
        <div class="mapa-horarios-wrap">
          ${renderAtividadesHtml(dia.atividades)}
        </div>
      </div>`;
  }

  // ── Seção B: Rotas ponto a ponto ──
  if (pontosValidos.length >= 2) {
    let legsHtml = '';
    for (let i = 0; i < pontosValidos.length - 1; i++) {
      const p1 = pontosValidos[i];
      const p2 = pontosValidos[i + 1];
      legsHtml += `
        <tr>
          <td class="rota-leg-nome">${p1.nome} → ${p2.nome}</td>
          <td class="rota-leg-btns">
            <button class="btn-tracar ape"
              data-modo="ape"
              data-lat1="${p1.lat}" data-lng1="${p1.lng}"
              data-lat2="${p2.lat}" data-lng2="${p2.lng}">🚶 A pé</button>
            <button class="btn-tracar carro"
              data-modo="carro"
              data-lat1="${p1.lat}" data-lng1="${p1.lng}"
              data-lat2="${p2.lat}" data-lng2="${p2.lng}">🚗 Carro</button>
          </td>
        </tr>`;
    }
    html += `
      <div class="rota-trecho">
        <div class="rota-trecho-header">🗺️ Rotas entre os pontos do dia</div>
        <table class="rota-legs-table"><tbody>
          ${legsHtml}
        </tbody></table>
        <div class="rota-completa-acoes">
          <button class="btn-tracar ape" data-modo="completa-ape">🚶 Dia completo</button>
          <button class="btn-tracar carro" data-modo="completa-carro">🚗 Dia completo</button>
        </div>
      </div>`;
  }

  // ── Seção C: Rotas por trecho (ROTAS[dia]) ──
  if (rotas && rotas.length) {
    rotas.forEach((rota, idx) => {
      html += `
        <div class="rota-trecho">
          <div class="rota-trecho-header">${rota.de.nome} → ${rota.para.nome}</div>
          <table class="rota-modos-table"><tbody>`;

      // ── A pé ──
      if (rota.ape === null) {
        html += `<tr class="rota-modo-row">
          <td class="rota-modo-icone">🚶 A pé</td>
          <td class="rota-modo-info">—</td><td></td></tr>`;
      } else if (!rota.ape.tempo) {
        html += `<tr class="rota-modo-row">
          <td class="rota-modo-icone">🚶 A pé</td>
          <td class="rota-modo-info rota-modo-instrucoes">${rota.ape.obs || '—'}</td>
          <td></td></tr>`;
      } else {
        const info = [rota.ape.tempo, rota.ape.distancia, rota.ape.preco].filter(Boolean).join(' · ');
        html += `<tr class="rota-modo-row">
          <td class="rota-modo-icone">🚶 A pé</td>
          <td class="rota-modo-info">${info}${rota.ape.obs ? `<div class="rota-modo-instrucoes">${rota.ape.obs}</div>` : ''}</td>
          <td><button class="btn-tracar ape"
            data-idx="${idx}" data-modo="ape"
            data-lat1="${rota.de.lat}" data-lng1="${rota.de.lng}"
            data-lat2="${rota.para.lat}" data-lng2="${rota.para.lng}">Traçar</button></td></tr>`;
      }

      // ── Transporte público / Metro ──
      if (rota.metro === null) {
        html += `<tr class="rota-modo-row">
          <td class="rota-modo-icone">🚇 Transporte</td>
          <td class="rota-modo-info">—</td><td></td></tr>`;
      } else {
        const info = [rota.metro.tempo, rota.metro.preco].filter(Boolean).join(' · ');
        html += `<tr class="rota-modo-row">
          <td class="rota-modo-icone">🚇 Transporte</td>
          <td class="rota-modo-info">${info}${rota.metro.instrucoes ? `<div class="rota-modo-instrucoes">${rota.metro.instrucoes}</div>` : ''}</td>
          <td></td></tr>`;
      }

      // ── Táxi/carro ──
      if (rota.taxi === null) {
        html += `<tr class="rota-modo-row">
          <td class="rota-modo-icone">🚕 Táxi</td>
          <td class="rota-modo-info">—</td><td></td></tr>`;
      } else {
        const info = [rota.taxi.tempo, rota.taxi.preco].filter(Boolean).join(' · ');
        html += `<tr class="rota-modo-row">
          <td class="rota-modo-icone">🚕 Táxi</td>
          <td class="rota-modo-info">${info}${rota.taxi.instrucoes ? `<div class="rota-modo-instrucoes">${rota.taxi.instrucoes}</div>` : ''}</td>
          <td><button class="btn-tracar carro"
            data-idx="${idx}" data-modo="carro"
            data-lat1="${rota.de.lat}" data-lng1="${rota.de.lng}"
            data-lat2="${rota.para.lat}" data-lng2="${rota.para.lng}">Traçar</button></td></tr>`;
      }

      html += `</tbody></table></div>`;
    });
  }

  panel.innerHTML = html;

  // ── Bind botões Traçar (único listener) ──
  const onStatus = (msg) => { status.textContent = msg; status.className = 'rota-status-loading'; };
  const onError  = (err) => { status.textContent = err; status.className = 'rota-status-error'; };

  panel.querySelectorAll('.btn-tracar').forEach(btn => {
    btn.addEventListener('click', () => {
      const modo = btn.dataset.modo;
      if (modo.startsWith('completa-')) {
        const m = modo === 'completa-ape' ? 'ape' : 'carro';
        desenharRotaCompleta(
          pontosValidos, m, onStatus,
          (result) => {
            const label = m === 'ape' ? 'a pé' : 'de carro';
            status.textContent = `✓ Rota completa ${label}: ${result.distKm.toFixed(1)} km · ${result.durationMin} min`;
            status.className = 'rota-status-ok';
          },
          onError
        );
      } else {
        const lat1 = parseFloat(btn.dataset.lat1);
        const lng1 = parseFloat(btn.dataset.lng1);
        const lat2 = parseFloat(btn.dataset.lat2);
        const lng2 = parseFloat(btn.dataset.lng2);
        desenharRota(
          lat1, lng1, lat2, lng2, modo, onStatus,
          (result) => {
            const label = modo === 'ape' ? 'A pé' : 'De carro';
            status.textContent = `✓ Rota ${label}: ${result.distKm.toFixed(1)} km · ${result.durationMin} min`;
            status.className = 'rota-status-ok';
          },
          onError
        );
      }
    });
  });
}

// Seletor de dia no mapa
const mapaDiaSelect = document.getElementById('mapa-dia-sel');
if (mapaDiaSelect) {
  DIAS.forEach(dia => {
    const opt = document.createElement('option');
    opt.value       = dia.dia;
    opt.textContent = `Dia ${dia.dia} — ${dia.cidade} (${fmtData(dia.data)})`;
    mapaDiaSelect.appendChild(opt);
  });
  mapaDiaSelect.addEventListener('change', () => {
    const nd = parseInt(mapaDiaSelect.value);
    diaAtivo = nd;
    renderMapa(nd);
  });
}

// ── ABA ANOTAÇÕES ────────────────────────────────────────────

// Sub-aba: Notas por dia
function initNotas() {
  const sel = document.getElementById('nota-dia-sel');
  DIAS.forEach(dia => {
    const opt       = document.createElement('option');
    opt.value       = dia.dia;
    opt.textContent = `Dia ${dia.dia} — ${dia.cidade}`;
    sel.appendChild(opt);
  });

  sel.addEventListener('change', () => carregarNota(parseInt(sel.value)));

  const ta = document.getElementById('nota-textarea');
  ta.addEventListener('input', () => salvarNota(parseInt(sel.value), ta.value));

  carregarNota(1);
}

function carregarNota(numeroDia) {
  anotacaoNota = numeroDia;
  document.getElementById('nota-dia-sel').value = numeroDia;
  const nota = ls('nota_' + numeroDia) || '';
  document.getElementById('nota-textarea').value = nota;
  atualizarStatusNota(nota);
}

function salvarNota(numeroDia, texto) {
  ls('nota_' + numeroDia, texto);
  atualizarStatusNota(texto);
}

function atualizarStatusNota(texto) {
  const status = document.getElementById('nota-status');
  if (texto) {
    status.textContent = `✓ Salvo · ${texto.length} caracteres`;
  } else {
    status.textContent = 'Nenhuma anotação ainda.';
  }
}

// Sub-aba: Gastos
function initGastos() {
  const sel = document.getElementById('gasto-dia-sel');
  DIAS.forEach(dia => {
    const opt       = document.createElement('option');
    opt.value       = dia.dia;
    opt.textContent = `Dia ${dia.dia} — ${dia.cidade}`;
    sel.appendChild(opt);
  });

  document.getElementById('btn-add-gasto').addEventListener('click', () => {
    const dia   = parseInt(document.getElementById('gasto-dia-sel').value) || 1;
    const desc  = document.getElementById('gasto-desc').value.trim();
    const valor = parseFloat(document.getElementById('gasto-valor').value);
    const cat   = document.getElementById('gasto-cat').value;

    if (!desc || isNaN(valor) || valor <= 0) {
      showToast('Preencha descrição e valor válidos');
      return;
    }

    const gastos = ls('gastos') || [];
    gastos.push({ id: Date.now(), dia, desc, valor, cat });
    ls('gastos', gastos);

    document.getElementById('gasto-desc').value  = '';
    document.getElementById('gasto-valor').value = '';
    renderGastos();
    showToast('Gasto adicionado!');
  });

  renderGastos();
}

function renderGastos() {
  const gastos = ls('gastos') || [];
  const lista  = document.getElementById('gastos-lista');
  const total  = document.getElementById('gastos-total-val');

  if (!gastos.length) {
    lista.innerHTML = '<p class="empty-msg">Nenhum gasto registrado ainda.</p>';
    total.textContent = '€ 0,00';
    return;
  }

  const sum = gastos.reduce((s, g) => s + g.valor, 0);
  total.textContent = `€ ${sum.toFixed(2).replace('.', ',')}  ·  R$ ${(sum * METADADOS.cambio).toFixed(2).replace('.', ',')}`;

  lista.innerHTML = gastos.map(g => {
    const dia = DIAS.find(d => d.dia === g.dia);
    return `
      <div class="gasto-item">
        <span class="gasto-desc">${g.desc}</span>
        <span class="gasto-cat">${g.cat}</span>
        <span class="gasto-dia">${dia ? `Dia ${dia.dia}` : ''}</span>
        <span class="gasto-valor">€ ${g.valor.toFixed(2).replace('.', ',')}</span>
        <button class="gasto-del" onclick="deletarGasto(${g.id})" title="Remover">✕</button>
      </div>`;
  }).join('');
}

function deletarGasto(id) {
  const gastos = (ls('gastos') || []).filter(g => g.id !== id);
  ls('gastos', gastos);
  renderGastos();
  showToast('Removido');
}

// Sub-aba: Avaliações
function initAvaliacoes() {
  // Estrelas
  const estrelas = document.querySelectorAll('.estrela-btn');
  estrelas.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      avaliRating = i + 1;
      estrelas.forEach((b, j) => b.classList.toggle('ativa', j < avaliRating));
    });
    btn.addEventListener('mouseover', () => {
      estrelas.forEach((b, j) => b.classList.toggle('ativa', j <= i));
    });
    btn.addEventListener('mouseout', () => {
      estrelas.forEach((b, j) => b.classList.toggle('ativa', j < avaliRating));
    });
  });

  document.getElementById('btn-add-avali').addEventListener('click', () => {
    const nome  = document.getElementById('avali-nome').value.trim();
    const texto = document.getElementById('avali-texto').value.trim();
    const dia   = parseInt(document.getElementById('avali-dia-sel').value) || 1;

    if (!nome) { showToast('Informe o nome do lugar'); return; }

    const avaliacoes = ls('avaliacoes') || [];
    avaliacoes.push({ id: Date.now(), nome, texto, nota: avaliRating, dia });
    ls('avaliacoes', avaliacoes);

    document.getElementById('avali-nome').value  = '';
    document.getElementById('avali-texto').value = '';
    avaliRating = 0;
    document.querySelectorAll('.estrela-btn').forEach(b => b.classList.remove('ativa'));

    renderAvaliacoes();
    showToast('Avaliação salva!');
  });

  // Seletor de dia
  const sel = document.getElementById('avali-dia-sel');
  DIAS.forEach(dia => {
    const opt       = document.createElement('option');
    opt.value       = dia.dia;
    opt.textContent = `Dia ${dia.dia} — ${dia.cidade}`;
    sel.appendChild(opt);
  });

  renderAvaliacoes();
}

function renderAvaliacoes() {
  const avaliacoes = ls('avaliacoes') || [];
  const lista      = document.getElementById('avaliacoes-lista');

  if (!avaliacoes.length) {
    lista.innerHTML = '<p class="empty-msg">Nenhuma avaliação ainda.</p>';
    return;
  }

  lista.innerHTML = avaliacoes.map(a => {
    const dia    = DIAS.find(d => d.dia === a.dia);
    const stars  = '★'.repeat(a.nota) + '☆'.repeat(5 - a.nota);
    return `
      <div class="avaliacao-item">
        <div class="avaliacao-header">
          <span class="avaliacao-nome">${a.nome}</span>
          <span class="avaliacao-stars">${stars}</span>
          <button class="gasto-del" onclick="deletarAvali(${a.id})" title="Remover">✕</button>
        </div>
        ${a.texto ? `<div class="avaliacao-texto">${a.texto}</div>` : ''}
        <div class="avaliacao-dia">${dia ? `Dia ${dia.dia} — ${dia.cidade}` : ''}</div>
      </div>`;
  }).join('');
}

function deletarAvali(id) {
  const avaliacoes = (ls('avaliacoes') || []).filter(a => a.id !== id);
  ls('avaliacoes', avaliacoes);
  renderAvaliacoes();
  showToast('Removido');
}

// ── Inicialização ────────────────────────────────────────────

function init() {
  // Preencher seletor de dias na aba Dia
  const diaSelect = document.getElementById('dia-select');
  DIAS.forEach(d => {
    const opt       = document.createElement('option');
    opt.value       = d.dia;
    opt.textContent = `Dia ${d.dia} — ${d.cidade} (${fmtData(d.data)})`;
    diaSelect.appendChild(opt);
  });
  diaSelect.addEventListener('change', () => renderDia(parseInt(diaSelect.value)));

  // Botões de navegação do dia
  document.getElementById('btn-dia-prev').addEventListener('click', () => {
    if (diaAtivo > 1) renderDia(diaAtivo - 1);
  });
  document.getElementById('btn-dia-next').addEventListener('click', () => {
    if (diaAtivo < METADADOS.totalDias) renderDia(diaAtivo + 1);
  });

  // Calcular dia inicial (hoje ou dia 1)
  const dataHoje = hoje();
  if (dataHoje >= METADADOS.dataInicio && dataHoje <= METADADOS.dataFim) {
    diaAtivo = diffDias(dataHoje, METADADOS.dataInicio) + 1;
  }

  // Renderizações iniciais
  renderHoje();
  renderTimeline();
  renderDia(diaAtivo);

  // Anotações
  initNotas();
  initGastos();
  initAvaliacoes();
}

document.addEventListener('DOMContentLoaded', init);
