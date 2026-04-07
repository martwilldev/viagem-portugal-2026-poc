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
    if (tab === 'calendario') renderCalendario();
    if (tab === 'hoteis') renderHoteis();
    if (tab === 'financeiro') renderFinanceiro();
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
    'Trem AV Roma→Florença (15/abr) — trenitalia.com ou italotreno.it',
    'Trem Florença→Veneza (noite 16/abr) — trenitalia.com ou italotreno.it',
  ];
  const confirmados = [
    'Voos: BEL→LIS, LIS→MAD, MAD→FCO, VCE→LIS, LIS→BEL — todos confirmados ✅',
    'Hotéis: Madrid (Fuentesol), Roma (Beauty Palace), Florença (B&B Dante), Veneza (Il giardino di Anna) ✅',
    'Tours Civitatis: free tour noturno, Vaticano, Coliseu, Uffizi — todos confirmados ✅',
    'Seguro viagem Ciclic 250 VIP — 3 apólices confirmadas ✅',
  ];
  return `
    <div class="alerta-card">
      <h4>⚠️ Pendentes antes da viagem</h4>
      <ul>
        ${pendentes.map(p => `<li>${p}</li>`).join('')}
      </ul>
    </div>
    <div class="alerta-card" style="border-left-color: var(--success, #48bb78); background: rgba(72,187,120,0.08)">
      <h4>✅ Já confirmado</h4>
      <ul>
        ${confirmados.map(p => `<li>${p}</li>`).join('')}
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

// ── ABA CALENDÁRIO ──────────────────────────────────────────

function renderCalendario() {
  const container = document.getElementById('calendario-content');
  const dataHoje = hoje();

  // Abril 2026: 1 = quarta (0=dom, 1=seg, ..., 6=sáb)
  // Vamos usar seg-dom (ISO)
  const ano = 2026, mes = 3; // 0-indexed: 3 = abril
  const primeiroDia = new Date(ano, mes, 1);
  const diasNoMes = new Date(ano, mes + 1, 0).getDate();
  // getDay: 0=dom → converter para seg=0
  const offsetInicio = (primeiroDia.getDay() + 6) % 7; // seg=0, ter=1, ..., dom=6

  // Mapa de data ISO → dia da viagem
  const diasPorData = {};
  DIAS.forEach(d => { diasPorData[d.data] = d; });

  const MAX_ATIV = 4;

  let html = `
    <div class="cal-header">
      <h3>Abril 2026</h3>
      <p>08/abr (qua) a 20/abr (dom) — 13 dias de viagem</p>
    </div>
    <div class="cal-grid">`;

  // Cabeçalho dias da semana
  const semana = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  semana.forEach(s => { html += `<div class="cal-weekday">${s}</div>`; });

  // Células vazias antes do dia 1
  for (let i = 0; i < offsetInicio; i++) {
    html += '<div class="cal-cell empty"></div>';
  }

  // Dias do mês
  for (let d = 1; d <= diasNoMes; d++) {
    const iso = `2026-04-${String(d).padStart(2, '0')}`;
    const dia = diasPorData[iso];
    const eHoje = iso === dataHoje;

    if (dia) {
      const cor = corCidade(dia.cidadeId);
      const ativs = (dia.atividades || []).filter(a => a.hora);
      const mostrar = ativs.slice(0, MAX_ATIV);
      const restante = ativs.length - MAX_ATIV;

      html += `<div class="cal-cell viagem${eHoje ? ' cal-hoje' : ''}" style="--cal-cor:${cor}; border-color:${cor}40" onclick="calDetalhe(${dia.dia})">`;
      html += `<div class="cal-dia-num">${d}</div>`;
      html += `<div class="cal-cidade">${dia.bandeira} ${dia.cidade}</div>`;
      html += '<div class="cal-atividades">';
      mostrar.forEach(a => {
        html += `<div class="cal-ativ ${a.tipo}">${a.hora} ${a.descricao}</div>`;
      });
      if (restante > 0) html += `<div class="cal-mais">+${restante} mais</div>`;
      html += '</div></div>';
    } else {
      html += `<div class="cal-cell${eHoje ? ' cal-hoje' : ''}"><div class="cal-dia-num">${d}</div></div>`;
    }
  }

  // Células vazias após o último dia
  const totalCells = offsetInicio + diasNoMes;
  const restante = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
  for (let i = 0; i < restante; i++) {
    html += '<div class="cal-cell empty"></div>';
  }

  html += '</div>';
  html += '<div id="cal-detalhe-panel"></div>';
  container.innerHTML = html;
}

function calDetalhe(numeroDia) {
  const panel = document.getElementById('cal-detalhe-panel');
  const dia = DIAS.find(d => d.dia === numeroDia);
  if (!dia) return;

  const cor = corCidade(dia.cidadeId);
  const ativs = dia.atividades || [];

  let html = `
    <div class="cal-detalhe">
      <div class="cal-detalhe-header" style="background:${cor}">
        <div>
          <h3>Dia ${dia.dia} — ${dia.cidade} ${dia.bandeira}</h3>
          <p>${fmtData(dia.data)} · ${dia.diaSemana}</p>
        </div>
      </div>
      <div class="cal-detalhe-body">
        <p style="font-size:0.88rem;color:var(--muted);margin-bottom:14px">${dia.resumo || ''}</p>
        <ul class="atividades-list">`;

  ativs.forEach(a => {
    html += `
      <li class="atividade-item">
        <span class="atividade-hora">${a.hora || ''}</span>
        <span class="atividade-dot ${a.tipo}"></span>
        <span class="atividade-desc">${a.descricao}${a.url ? ` <a href="${a.url}" target="_blank" class="atividade-link">link</a>` : ''}</span>
      </li>`;
  });

  html += `</ul>
        <div style="margin-top:14px">
          <button class="btn btn-primary btn-sm" onclick="irParaDia(${dia.dia})">Ver dia completo</button>
        </div>
      </div>
    </div>`;

  panel.innerHTML = html;
  panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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
      if (dia.hotel?.nome?.startsWith('Sem hotel')) badges.push(`<span class="badge badge-pendente">🧳 conexão</span>`);
      const temTransportePendente = dia.alertas?.some(a => /pendente/i.test(a) && /trem/i.test(a));
      if (temTransportePendente) badges.push(`<span class="badge badge-urgente">🚂 trem pendente</span>`);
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
          <span class="atividade-desc">${a.descricao}${a.url ? ` <a href="${a.url}" target="_blank" rel="noopener noreferrer" class="atividade-link" title="Abrir site">↗</a>` : ''}</span>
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

// ── ABA HOTÉIS ───────────────────────────────────────────────

const HOTEIS_INFO = [
  {
    cidade: 'Lisboa', cidadeId: 'lisboa-ida', bandeira: '🇵🇹',
    noites: 1, checkin: '2026-04-08', checkout: '2026-04-09',
    status: 'informal',
    nome: 'Casa da Vitória (irmã)',
    endereco: 'Praça António José de Almeida, Porta 2, 1º Dto, 2845-343 Amora, Seixal',
    lat: 38.6220, lng: -9.0992,
    preco: 0, taxaMunicipal: 0,
    booking: null, pin: null,
    checkinHora: null, checkoutHora: '05:30 (dia 09/abr)',
    telefone: null,
    pagamento: null,
    cancelamento: null,
    alertas: ['Saída 05:30 dia 09/abr para aeroporto LIS — VTC/Uber (~30 min)'],
    notas: 'Hospedagem na casa da irmã Vitória. Sul do Tejo (Seixal), ~30 min do aeroporto. Gratuito.',
  },
  {
    cidade: 'Madrid', cidadeId: 'madrid', bandeira: '🇪🇸',
    noites: 3, checkin: '2026-04-09', checkout: '2026-04-12',
    status: 'confirmado',
    nome: 'Hostal Fuentesol — Quarto Triplo',
    endereco: 'Victoria, 2, 3º izq., Centro, 28012 Madrid',
    lat: 40.4158, lng: -3.7029,
    preco: 497, taxaMunicipal: 0,
    booking: '5411031678', pin: '1204',
    checkinHora: '12:30', checkoutHora: '11:00 (sair ~06:00)',
    telefone: '+34 915 21 66 74',
    pagamento: '⚠️ Pagar €497 no check-in — levar dinheiro/cartão',
    cancelamento: null,
    alertas: [
      'TÁXI GRATUITO Genius: solicitar via Booking.com na confirmação #5411031678 antes do embarque (MAD→Fuentesol, ~16 min, até 3p)',
      'Informar horário de chegada com antecedência · check-in a partir 12:30',
      'Checkout ~06:00 dia 12/abr — voo MAD→FCO 07:05 (sair cedo)',
    ],
    notas: 'Central, próximo à Puerta del Sol e Gran Vía. Valor a pagar no check-in.',
  },
  {
    cidade: 'Roma', cidadeId: 'roma', bandeira: '🇮🇹',
    noites: 3, checkin: '2026-04-12', checkout: '2026-04-15',
    status: 'confirmado',
    nome: 'Hotel Beauty Palace — Vertex Group',
    endereco: 'Via Principe Amedeo 79, Estação Termini, 00185 Roma',
    lat: 41.9035, lng: 12.5018,
    preco: 375.30, taxaMunicipal: 45,
    booking: '6549088429', pin: '4156',
    checkinHora: '14:00–23:30', checkoutHora: '05:00–10:00',
    telefone: '+39 329 222 4441',
    pagamento: '€375,30 JÁ PAGO · Falta pagar €45 taxa municipal no check-out (€15/p × 3p × 3n)',
    cancelamento: null,
    alertas: [
      'Sobretaxa €30 se chegar após 23:30 — avisar recepção com horário de chegada (Beauty Palace chega ~11:00 dia 12/abr)',
      'Checkout: janela 05:00–10:00 — sair ~08:00 dia 15/abr (trem Roma→Florença)',
    ],
    notas: 'Próximo à Estação Termini. €375,30 já pago. €45 taxa municipal pagar no check-out.',
  },
  {
    cidade: 'Florença', cidadeId: 'florenca', bandeira: '🇮🇹',
    noites: 1, checkin: '2026-04-15', checkout: '2026-04-16',
    status: 'confirmado',
    nome: 'B&B Dante Alighieri',
    endereco: 'Piazza della Repubblica 3, 50123 Firenze',
    lat: 43.7731, lng: 11.2484,
    preco: 198, taxaMunicipal: 0,
    booking: '5785284108', pin: '4246',
    checkinHora: '14:00–21:00', checkoutHora: '08:00–11:00',
    telefone: null,
    pagamento: '€198 JÁ PAGO (€180 + €18 taxa municipal inclusa)',
    cancelamento: 'Grátis até 11/abr (prazo expirado)',
    alertas: [
      'Trem Florença→Veneza ~06:30 dia 17 — exigir check-out 06:00 ou guarda-volumes disponível de madrugada',
    ],
    notas: 'Zona SMN (Santa Maria Novella) — central para a estação de trem Firenze SMN.',
  },
  {
    cidade: 'Veneza', cidadeId: 'veneza', bandeira: '🇮🇹',
    noites: 2, checkin: '2026-04-16', checkout: '2026-04-18',
    status: 'confirmado',
    nome: 'Il giardino di Anna',
    endereco: 'Calle de la Misericordia 386, Cannaregio, 30121 Venezia',
    lat: 45.4434, lng: 12.3269,
    preco: 392, taxaMunicipal: 0,
    booking: '6553218442', pin: '6321',
    checkinHora: '15:00–23:00', checkoutHora: '08:00–10:00',
    telefone: '+39 342 041 8724',
    pagamento: '€392 JÁ PAGO (€360 + €32 taxa municipal inclusa)',
    cancelamento: 'Não cancelável — prazo expirado em 01/abr',
    alertas: [
      'Combinar horário de chegada por telefone ou mensagem — chegada estimada ~21:00 dia 16/abr',
      'Checkout até 10:00 dia 18/abr · trem VCE→MIL ~13:30 (folga suficiente)',
    ],
    notas: 'Apartamento 1 quarto. Bairro Cannaregio — local, longe do turismo massivo.',
  },
  {
    cidade: 'Lisboa', cidadeId: 'lisboa-ida', bandeira: '🇵🇹',
    noites: 2, checkin: '2026-04-18', checkout: '2026-04-20',
    status: 'informal',
    nome: 'Casa da Vitória (irmã)',
    endereco: 'Praça António José de Almeida, Porta 2, 1º Dto, 2845-343 Amora, Seixal',
    lat: 38.6220, lng: -9.0992,
    preco: 0, taxaMunicipal: 0,
    booking: null, pin: null,
    checkinHora: 'Chegada ~22:00 (18/abr)', checkoutHora: '08:00 (dia 20/abr)',
    telefone: null,
    pagamento: null,
    cancelamento: null,
    alertas: ['Saída 08:00 dia 20/abr para aeroporto LIS — voo LIS→BEL 11:00 (TAP TP51, Ref YAJZAW)'],
    notas: '2ª estadia em Lisboa (retorno de Milão às 22:00). Casa da irmã Vitória. Gratuito.',
  },
];

function renderHoteis() {
  const container = document.getElementById('hoteis-content');

  const fmtDate = iso => new Date(iso + 'T12:00:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', weekday: 'short' });

  const confirmados = HOTEIS_INFO.filter(h => h.status === 'confirmado');
  const totalPreco = confirmados.reduce((s, h) => s + (h.preco || 0) + (h.taxaMunicipal || 0), 0);
  const totalNoites = HOTEIS_INFO.reduce((s, h) => s + h.noites, 0);

  let html = `
    <div class="hoteis-summary">
      <div class="hoteis-stat">
        <span class="hoteis-stat-valor">${HOTEIS_INFO.length}</span>
        <span class="hoteis-stat-label">hospedagens</span>
      </div>
      <div class="hoteis-stat">
        <span class="hoteis-stat-valor">${totalNoites}</span>
        <span class="hoteis-stat-label">noites</span>
      </div>
      <div class="hoteis-stat">
        <span class="hoteis-stat-valor">${confirmados.length}</span>
        <span class="hoteis-stat-label">confirmadas</span>
      </div>
      <div class="hoteis-stat" style="background:var(--success-bg);border-color:#c8e6c9">
        <span class="hoteis-stat-valor" style="color:var(--success)">€${totalPreco.toFixed(0)}</span>
        <span class="hoteis-stat-label">total hospedagem</span>
      </div>
    </div>
    <div class="hoteis-grid">`;

  for (const h of HOTEIS_INFO) {
    const cor = corCidade(h.cidadeId);
    const statusBadge = h.status === 'confirmado' ? 'badge-confirmado' : 'badge-ok';
    const statusLabel = h.status === 'confirmado' ? '✅ Confirmado' : '🏠 Familiar · Grátis';
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${h.lat},${h.lng}`;

    html += `
      <div class="hotel-card" style="border-left:4px solid ${cor}">
        <div class="hotel-card-header">
          <div class="hotel-header-top">
            <span class="hotel-cidade" style="color:${cor}">${h.cidade} ${h.bandeira}</span>
            <span class="badge ${statusBadge}">${statusLabel}</span>
          </div>
          <div class="hotel-nome">${h.nome}</div>
          <div class="hotel-datas">${fmtDate(h.checkin)} → ${fmtDate(h.checkout)} · <strong>${h.noites} ${h.noites === 1 ? 'noite' : 'noites'}</strong></div>
        </div>
        <div class="hotel-card-body">`;

    if (h.endereco) {
      html += `
          <div class="hotel-row">
            <span class="hotel-row-icon">📍</span>
            <span>${h.endereco} <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="atividade-link">Mapa ↗</a></span>
          </div>`;
    }

    if (h.checkinHora || h.checkoutHora) {
      const ci = h.checkinHora ? `Check-in: <strong>${h.checkinHora}</strong>` : '';
      const co = h.checkoutHora ? `Check-out: <strong>${h.checkoutHora}</strong>` : '';
      html += `
          <div class="hotel-row">
            <span class="hotel-row-icon">🕐</span>
            <span>${[ci, co].filter(Boolean).join(' &nbsp;·&nbsp; ')}</span>
          </div>`;
    }

    if (h.booking) {
      html += `
          <div class="hotel-row">
            <span class="hotel-row-icon">🔖</span>
            <span>Booking <strong>#${h.booking}</strong> &nbsp;·&nbsp; PIN <strong class="hotel-pin">${h.pin}</strong></span>
          </div>`;
    }

    if (h.telefone) {
      html += `
          <div class="hotel-row">
            <span class="hotel-row-icon">📞</span>
            <span><a href="tel:${h.telefone}" style="color:var(--primary)">${h.telefone}</a></span>
          </div>`;
    }

    if (h.preco !== null) {
      const v = h.preco === 0 ? 'Grátis' : `€${h.preco.toFixed(2).replace('.', ',')}${h.taxaMunicipal ? ` + €${h.taxaMunicipal} taxa municipal` : ''}`;
      html += `
          <div class="hotel-row">
            <span class="hotel-row-icon">💶</span>
            <span>${v}</span>
          </div>`;
    }

    if (h.pagamento) {
      html += `
          <div class="hotel-row hotel-row-pagamento">
            <span class="hotel-row-icon">💳</span>
            <span>${h.pagamento}</span>
          </div>`;
    }

    if (h.cancelamento) {
      const cls = h.cancelamento.startsWith('Não') ? 'hotel-cancel-nao' : 'hotel-cancel-ok';
      html += `
          <div class="hotel-row">
            <span class="hotel-row-icon">🔄</span>
            <span class="${cls}">${h.cancelamento}</span>
          </div>`;
    }

    if (h.notas) {
      html += `<div class="hotel-nota">${h.notas}</div>`;
    }

    if (h.alertas && h.alertas.length) {
      html += `<div class="hotel-alertas">${h.alertas.map(a => `<div class="hotel-alerta-item">⚠️ ${a}</div>`).join('')}</div>`;
    }

    html += `
        </div>
      </div>`;
  }

  html += `</div>`;
  container.innerHTML = html;
}

// ── ABA FINANCEIRO ───────────────────────────────────────────

function corNomeCidade(nome) {
  const base = nome.split(' → ')[0].trim();
  const map = {
    'Lisboa':  'var(--cor-lisboa)',
    'Madrid':  'var(--cor-madrid)',
    'Roma':    'var(--cor-roma)',
    'Florença':'var(--cor-florenca)',
    'Veneza':  'var(--cor-veneza)',
    'Milão':   'var(--cor-milao)',
  };
  return map[base] || 'var(--muted)';
}

function corIdCidade(id) {
  const map = {
    'Lisboa':   'var(--cor-lisboa)',
    'Madrid':   'var(--cor-madrid)',
    'Roma':     'var(--cor-roma)',
    'Florenca': 'var(--cor-florenca)',
    'Veneza':   'var(--cor-veneza)',
    'Milao':    'var(--cor-milao)',
  };
  return map[id] || 'var(--muted)';
}

function renderFinanceiro() {
  const container = document.getElementById('financeiro-content');
  const reservas  = FINANCEIRO.todasReservas;
  const pagas     = reservas.filter(r => r.status === 'PAGO');
  const pendentes = reservas.filter(r => r.status === 'PENDENTE');

  const totalEstEur = FINANCEIRO.orcamentoDiario.reduce((s, d) => s + d.eur_est, 0);
  const totalEstBrl = FINANCEIRO.orcamentoDiario.reduce((s, d) => s + d.brl_est, 0);

  // ── Resumo ──────────────────────────────────────────────────
  let html = `
    <div class="fin-summary">
      <div class="fin-stat" style="border-left:4px solid var(--success)">
        <div class="fin-stat-icone">✅</div>
        <div class="fin-stat-valor">${pagas.length}</div>
        <div class="fin-stat-label">itens pagos</div>
      </div>
      <div class="fin-stat" style="border-left:4px solid var(--warning)">
        <div class="fin-stat-icone">⏳</div>
        <div class="fin-stat-valor">${pendentes.length}</div>
        <div class="fin-stat-label">pendentes</div>
      </div>
      <div class="fin-stat" style="border-left:4px solid var(--primary)">
        <div class="fin-stat-icone">📅</div>
        <div class="fin-stat-valor">€ ${totalEstEur.toLocaleString('pt-BR')}</div>
        <div class="fin-stat-label">orçamento diário total est.</div>
        <div class="fin-stat-sub">≈ R$ ${totalEstBrl.toLocaleString('pt-BR')}</div>
      </div>
      <div class="fin-stat" style="border-left:4px solid var(--muted)">
        <div class="fin-stat-icone">💱</div>
        <div class="fin-stat-valor">€1 = R$ ${FINANCEIRO.cambio.toFixed(2)}</div>
        <div class="fin-stat-label">câmbio de referência</div>
      </div>
    </div>`;

  // ── Resumo por Categoria ─────────────────────────────────────
  const cambioR = FINANCEIRO.cambio;
  const todasR  = FINANCEIRO.todasReservas;

  const brlDe = r => r.valor_brl ?? (r.valor_eur != null ? r.valor_eur * cambioR : 0);

  const belLisBrl   = brlDe(todasR.find(r => r.tipo === 'Voo' && r.codigo === 'YAJZAW' && r.item.includes('BEL')) || {});
  const voosEurBrl  = todasR.filter(r => r.tipo === 'Voo' && r.status === 'PAGO' && r.codigo !== 'YAJZAW' && (r.valor_eur > 0 || r.valor_brl > 0)).reduce((s, r) => s + brlDe(r), 0);
  const hoteisBrl   = todasR.filter(r => r.tipo === 'Hospedagem' && r.status === 'PAGO' && (r.valor_eur > 0 || r.valor_brl > 0)).reduce((s, r) => s + brlDe(r), 0);
  const toursBrl    = todasR.filter(r => r.tipo === 'Ingresso' && r.status === 'PAGO' && (r.valor_brl > 0 || r.valor_eur > 0)).reduce((s, r) => s + brlDe(r), 0);
  const seguroBrl   = todasR.filter(r => r.tipo === 'Seguro'   && r.status === 'PAGO').reduce((s, r) => s + brlDe(r), 0);
  const pendBrl     = todasR.filter(r => r.tipo === 'Ingresso' && r.status === 'PENDENTE' && (r.valor_eur > 0 || r.valor_brl > 0)).reduce((s, r) => s + brlDe(r), 0);

  const comidaEur   = FINANCEIRO.orcamentoDiario.reduce((s, d) => s + (d.eur_comida || 0), 0);
  const taxiEur     = FINANCEIRO.orcamentoDiario.reduce((s, d) => s + (d.eur_taxi   || 0), 0);
  const comidaBrl   = comidaEur * cambioR;
  const taxiBrl     = taxiEur   * cambioR;

  const subEuropa   = voosEurBrl + hoteisBrl + toursBrl + seguroBrl;
  const totalPago   = belLisBrl + subEuropa;
  const totalEstim  = totalPago + comidaBrl + taxiBrl + pendBrl;

  const fmtBrl = v => 'R$\u00a0' + v.toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  const fmtEur = v => '€\u00a0'  + v.toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 0 });

  html += `
    <div class="fin-section">
      <h3>💰 Resumo por Categoria</h3>
      <table class="fin-table">
        <thead>
          <tr>
            <th>Categoria</th>
            <th style="text-align:right">R$</th>
            <th style="text-align:right">€ ref.</th>
            <th>Observação</th>
          </tr>
        </thead>
        <tbody>
          <tr style="background:var(--bg-alt)">
            <td>✈️ Passagem Belém ↔ Lisboa</td>
            <td style="text-align:right;font-weight:700">${fmtBrl(belLisBrl)}</td>
            <td style="text-align:right;color:var(--muted)">${fmtEur(belLisBrl / cambioR)}</td>
            <td>TAP TP48 + TP51 (3p, ida+volta) — Ref YAJZAW</td>
          </tr>
          <tr>
            <td>✈️ Voos internos Europa</td>
            <td style="text-align:right;font-weight:700">${fmtBrl(voosEurBrl)}</td>
            <td style="text-align:right;color:var(--muted)">${fmtEur(voosEurBrl / cambioR)}</td>
            <td>LIS→MAD · MAD→FCO · MXP→LIS (3p)</td>
          </tr>
          <tr>
            <td>🏨 Hotéis</td>
            <td style="text-align:right;font-weight:700">${fmtBrl(hoteisBrl)}</td>
            <td style="text-align:right;color:var(--muted)">${fmtEur(hoteisBrl / cambioR)}</td>
            <td>Madrid · Roma · Florença · Veneza (confirmados)</td>
          </tr>
          <tr>
            <td>🎫 Tours confirmados</td>
            <td style="text-align:right;font-weight:700">${fmtBrl(toursBrl)}</td>
            <td style="text-align:right;color:var(--muted)">${fmtEur(toursBrl / cambioR)}</td>
            <td>Vaticano · Coliseu · Uffizi (Civitatis)</td>
          </tr>
          <tr>
            <td>🛡️ Seguro viagem</td>
            <td style="text-align:right;font-weight:700">${fmtBrl(seguroBrl)}</td>
            <td style="text-align:right;color:var(--muted)">${fmtEur(seguroBrl / cambioR)}</td>
            <td>Ciclic 250 VIP — 3 apólices</td>
          </tr>
          <tr style="background:var(--bg-alt);font-style:italic">
            <td>🍕 Comida estimada (13 dias)</td>
            <td style="text-align:right;font-weight:700">${fmtBrl(comidaBrl)}</td>
            <td style="text-align:right;color:var(--muted)">${fmtEur(comidaEur)}</td>
            <td>Café + almoço + jantar para 3 pessoas</td>
          </tr>
          <tr style="font-style:italic">
            <td>🚕 Táxi + transporte local estimado</td>
            <td style="text-align:right;font-weight:700">${fmtBrl(taxiBrl)}</td>
            <td style="text-align:right;color:var(--muted)">${fmtEur(taxiEur)}</td>
            <td>Metro · Uber · Leonardo Express · Vaporetto · Trens AV</td>
          </tr>
          <tr style="background:var(--bg-alt);font-style:italic">
            <td>🎟️ Ingressos pendentes (estimado)</td>
            <td style="text-align:right;font-weight:700">${fmtBrl(pendBrl)}</td>
            <td style="text-align:right;color:var(--muted)">${fmtEur(pendBrl / cambioR)}</td>
            <td>Prado · Palácio Real · Flamenco · Reina Sofia · Accademia</td>
          </tr>
        </tbody>
        <tfoot>
          <tr style="background:#e8f5e9;font-weight:800">
            <td>✅ Subtotal Europa (sem passagem BEL↔LIS)</td>
            <td style="text-align:right">${fmtBrl(subEuropa + comidaBrl + taxiBrl + pendBrl)}</td>
            <td style="text-align:right;color:var(--muted)">${fmtEur((subEuropa + comidaBrl + taxiBrl + pendBrl) / cambioR)}</td>
            <td style="color:var(--muted)">≈ ${fmtBrl((subEuropa + comidaBrl + taxiBrl + pendBrl) / 3)} por pessoa</td>
          </tr>
          <tr style="background:#1F4E79;color:#fff;font-weight:800;font-size:1.05em">
            <td>🌍 TOTAL ESTIMADO DA VIAGEM</td>
            <td style="text-align:right">${fmtBrl(totalEstim)}</td>
            <td style="text-align:right;opacity:.8">${fmtEur(totalEstim / cambioR)}</td>
            <td style="opacity:.8">≈ ${fmtBrl(totalEstim / 3)} por pessoa</td>
          </tr>
        </tfoot>
      </table>
    </div>`;

  // ── Todas as Reservas ────────────────────────────────────────
  const tipoIcone = {
    'Voo':       '✈️',
    'Trem AV':   '🚄',
    'Hospedagem':'🏨',
    'Ingresso':  '🎫',
    'Seguro':    '🛡️',
  };

  html += `
    <div class="fin-section">
      <h3>📋 Todas as Reservas</h3>
      <div class="fin-filtros">
        <button class="fin-filtro-btn active" data-filtro="todos">Todos (${reservas.length})</button>
        <button class="fin-filtro-btn" data-filtro="PAGO">✅ Pagos (${pagas.length})</button>
        <button class="fin-filtro-btn" data-filtro="PENDENTE">⏳ Pendentes (${pendentes.length})</button>
      </div>
      <div class="fin-table-wrap">
        <table class="fin-table" id="reservas-table">
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Item</th>
              <th>Data</th>
              <th style="text-align:right">€</th>
              <th style="text-align:right">R$</th>
              <th>Status</th>
              <th>Código</th>
              <th>Observação</th>
            </tr>
          </thead>
          <tbody>`;

  for (const r of reservas) {
    const statusCls   = r.status === 'PAGO' ? 'badge-confirmado' : 'badge-pendente';
    const statusLabel = r.status === 'PAGO' ? '✅ Pago' : '⏳ Pendente';
    const icone  = tipoIcone[r.tipo] || '📦';
    const cambio = FINANCEIRO.cambio;
    const eur    = r.valor_eur;
    const brl    = r.valor_brl;
    const fmt2   = { minimumFractionDigits: 2, maximumFractionDigits: 2 };
    let eurDisp, brlDisp;
    if (eur === 0 && brl === 0) {
      eurDisp = brlDisp = 'Grátis';
    } else if (eur === null && brl === null) {
      eurDisp = brlDisp = '—';
    } else {
      const eurVal = eur != null ? eur : brl / cambio;
      const brlVal = brl != null ? brl : eur * cambio;
      eurDisp = '€\u00a0' + eurVal.toLocaleString('pt-BR', fmt2);
      brlDisp = 'R$\u00a0' + brlVal.toLocaleString('pt-BR', fmt2);
    }
    html += `
            <tr class="fin-row" data-status="${r.status}">
              <td><span class="fin-tipo">${icone} ${r.tipo}</span></td>
              <td class="fin-item-cell">${r.item}</td>
              <td class="fin-data-cell">${r.data}</td>
              <td class="fin-valor-cell" style="text-align:right;font-weight:600">${eurDisp}</td>
              <td class="fin-valor-cell" style="text-align:right;color:var(--muted)">${brlDisp}</td>
              <td><span class="badge ${statusCls}">${statusLabel}</span></td>
              <td class="fin-codigo-cell">${r.codigo}</td>
              <td class="fin-obs-cell">${r.obs}</td>
            </tr>`;
  }

  html += `
          </tbody>
        </table>
      </div>
    </div>`;

  // ── Orçamento Diário ─────────────────────────────────────────
  html += `
    <div class="fin-section">
      <h3>📅 Orçamento Diário Estimado</h3>
      <div class="fin-table-wrap">
        <table class="fin-table">
          <thead>
            <tr>
              <th style="text-align:center">Dia</th>
              <th>Data</th>
              <th>Cidade</th>
              <th>Pernoite</th>
              <th style="text-align:right">Est. €</th>
              <th style="text-align:right">Est. R$</th>
              <th>Âncoras do dia</th>
            </tr>
          </thead>
          <tbody>`;

  let totalEur = 0, totalBrl = 0;
  FINANCEIRO.orcamentoDiario.forEach((d, i) => {
    totalEur += d.eur_est;
    totalBrl += d.brl_est;
    const cor = corNomeCidade(d.cidade);
    html += `
            <tr>
              <td style="text-align:center;font-weight:800;color:${cor}">${i + 1}</td>
              <td style="white-space:nowrap">${d.data}</td>
              <td>${d.cidade}</td>
              <td>${d.pernoite}</td>
              <td style="text-align:right;font-weight:600">€ ${d.eur_est}</td>
              <td style="text-align:right;color:var(--muted)">R$ ${d.brl_est.toLocaleString('pt-BR')}</td>
              <td class="fin-obs-cell">${d.ancoras}</td>
            </tr>`;
  });

  html += `
          </tbody>
          <tfoot>
            <tr class="fin-total-row">
              <td colspan="4" style="text-align:right;font-weight:700">TOTAL ESTIMADO</td>
              <td style="text-align:right;font-weight:700;color:var(--primary)">€ ${totalEur.toLocaleString('pt-BR')}</td>
              <td style="text-align:right;font-weight:700;color:var(--primary)">R$ ${totalBrl.toLocaleString('pt-BR')}</td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>`;

  // ── Orçamento por Cidade ─────────────────────────────────────
  const maxEur = Math.max(...FINANCEIRO.orcamentoPorCidade.map(c => c.eur_est));

  html += `
    <div class="fin-section">
      <h3>🏙️ Orçamento por Cidade</h3>
      <div class="fin-cidades-bars">`;

  for (const c of FINANCEIRO.orcamentoPorCidade) {
    const pct = Math.round((c.eur_est / maxEur) * 100);
    const cor = corIdCidade(c.cidade);
    html += `
        <div class="fin-cidade-row">
          <div class="fin-cidade-nome">${c.cidade}</div>
          <div class="fin-bar-wrap">
            <div class="fin-bar" style="width:${pct}%;background:${cor}"></div>
          </div>
          <div class="fin-cidade-eur" style="color:${cor}">€ ${c.eur_est}</div>
          <div class="fin-cidade-brl">R$ ${(c.eur_est * FINANCEIRO.cambio).toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</div>
        </div>`;
  }

  html += `
      </div>
    </div>`;

  // ── Já Paguei (detalhado) ────────────────────────────────────
  html += `
    <div class="fin-section">
      <h3>💳 Pré-viagem — Já Paguei</h3>
      <div class="fin-table-wrap">
        <table class="fin-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Data pag.</th>
              <th style="text-align:right">Valor €</th>
              <th style="text-align:right">Valor R$</th>
              <th>Cartão / Meio</th>
              <th>Ref</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>`;

  let totalJaPago = 0;
  for (const p of FINANCEIRO.jaPagei) {
    const statusCls   = p.status === 'PAGO' ? 'badge-confirmado' : 'badge-pendente';
    const statusLabel = p.status === 'PAGO' ? '✅ Pago' : '⏳ Pendente';
    if (p.status === 'PAGO') totalJaPago += p.valor_eur;
    html += `
            <tr>
              <td>${p.descricao}</td>
              <td>${p.data}</td>
              <td style="text-align:right;font-weight:600">€ ${p.valor_eur.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
              <td style="text-align:right;color:var(--muted)">R$ ${p.valor_brl.toLocaleString('pt-BR')}</td>
              <td>${p.cartao}</td>
              <td class="fin-codigo-cell">${p.ref}</td>
              <td><span class="badge ${statusCls}">${statusLabel}</span></td>
            </tr>`;
  }

  html += `
          </tbody>
          <tfoot>
            <tr class="fin-total-row">
              <td colspan="2" style="text-align:right;font-weight:700">TOTAL PAGO</td>
              <td style="text-align:right;font-weight:700;color:var(--success)">€ ${totalJaPago.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
              <td colspan="4"></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>`;

  container.innerHTML = html;

  // Filtros da tabela de reservas
  container.querySelectorAll('.fin-filtro-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.fin-filtro-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filtro = btn.dataset.filtro;
      container.querySelectorAll('#reservas-table .fin-row').forEach(row => {
        row.style.display = (filtro === 'todos' || row.dataset.status === filtro) ? '' : 'none';
      });
    });
  });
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
