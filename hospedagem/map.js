// ============================================================
// map.js — Leaflet: mapa por camadas, marcadores, rotas
// ============================================================

let leafletMap = null;
let mapLayers  = { hoteis: null, atracoes: null, transito: null, aeroporto: null };
let layerControl = null;

// Coordenadas do hotel confirmado — referência para cálculo de rotas
let _refLat = null;
let _refLng = null;

function setHotelReferencia(lat, lng) {
  _refLat = lat || null;
  _refLng = lng || null;
}

// ── Inicialização ───────────────────────────────────────────

function initMap(containerId, lat, lng, zoom) {
  if (leafletMap) { leafletMap.remove(); leafletMap = null; layerControl = null; }

  mapLayers = {
    hoteis:    L.layerGroup(),
    atracoes:  L.layerGroup(),
    transito:  L.layerGroup(),
    aeroporto: L.layerGroup(),
  };

  const attr_carto = '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> © <a href="https://carto.com/">CARTO</a>';
  const attr_esri  = 'Tiles © Esri';

  // Padrão: Positron — fundo claro e limpo, pins se destacam
  const layerPositron = L.tileLayer(
    'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
    { attribution: attr_carto, subdomains: 'abcd', maxZoom: 20 }
  );
  // Positron sem labels — máximo minimalismo
  const layerPositronNoLabels = L.tileLayer(
    'https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png',
    { attribution: attr_carto, subdomains: 'abcd', maxZoom: 20 }
  );
  // Dark Matter — tema escuro, pins neon contrastam bem
  const layerDark = L.tileLayer(
    'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    { attribution: attr_carto, subdomains: 'abcd', maxZoom: 20 }
  );
  // OSM padrão — mais detalhado, mais carregado
  const layerOSM = L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    { attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>', maxZoom: 19 }
  );
  // Satélite Esri
  const layerSatelite = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    { attribution: attr_esri, maxZoom: 19 }
  );

  leafletMap = L.map(containerId, { layers: [layerPositron] }).setView([lat, lng], zoom || 13);
  Object.values(mapLayers).forEach(l => l.addTo(leafletMap));

  layerControl = L.control.layers(
    {
      '☀️ Limpo (padrão)':  layerPositron,
      '⬜ Sem texto':        layerPositronNoLabels,
      '🌑 Escuro':           layerDark,
      '🗺️ Detalhado (OSM)': layerOSM,
      '🛰️ Satélite':         layerSatelite,
    },
    {
      '🏨 Hotéis':          mapLayers.hoteis,
      '🏛️ Atrações':        mapLayers.atracoes,
      '🚇 Transporte público': mapLayers.transito,
      '✈️ Aeroporto':       mapLayers.aeroporto,
    },
    { position: 'topright', collapsed: true }
  ).addTo(leafletMap);

  return leafletMap;
}

function clearMarkers() {
  Object.values(mapLayers).forEach(l => { if (l) l.clearLayers(); });
}

// ── Ícones ─────────────────────────────────────────────────

function _makeHotelIcon(tipo) {
  const cfg = {
    confirmado: { bg: '#1565c0', size: 20, border: '3px solid white' },
    candidato:  { bg: '#388e3c', size: 15, border: '2.5px solid white' },
  }[tipo] || { bg: '#1e88e5', size: 15, border: '2.5px solid white' };

  return L.divIcon({
    html: `<div style="
      background:${cfg.bg};width:${cfg.size}px;height:${cfg.size}px;
      border-radius:50%;border:${cfg.border};
      box-shadow:0 2px 8px rgba(0,0,0,0.45);"></div>`,
    className: '',
    iconSize: [cfg.size, cfg.size],
    iconAnchor: [cfg.size / 2, cfg.size / 2],
    popupAnchor: [0, -(cfg.size / 2) - 2],
  });
}

function _makeAtracaoIcon() {
  return L.divIcon({
    html: `<div style="
      background:#FF6D00;width:11px;height:11px;border-radius:50%;
      border:2px solid white;box-shadow:0 1px 5px rgba(0,0,0,0.35);"></div>`,
    className: '',
    iconSize: [11, 11], iconAnchor: [5.5, 5.5], popupAnchor: [0, -8],
  });
}

function _makeMetroIcon(linha) {
  const label = (linha || 'M').replace(/linha\s*/gi, '').trim().slice(0, 2).toUpperCase();
  return L.divIcon({
    html: `<div style="
      background:#6a1b9a;color:white;width:18px;height:18px;border-radius:4px;
      border:2px solid white;box-shadow:0 1px 5px rgba(0,0,0,0.4);
      display:flex;align-items:center;justify-content:center;
      font-size:8px;font-weight:700;line-height:1;">${label}</div>`,
    className: '',
    iconSize: [18, 18], iconAnchor: [9, 9], popupAnchor: [0, -11],
  });
}

function _makeBusIcon() {
  return L.divIcon({
    html: `<div style="
      background:#e65100;color:white;width:15px;height:15px;border-radius:3px;
      border:2px solid white;box-shadow:0 1px 4px rgba(0,0,0,0.35);
      display:flex;align-items:center;justify-content:center;
      font-size:8px;font-weight:700;line-height:1;">B</div>`,
    className: '',
    iconSize: [15, 15], iconAnchor: [7.5, 7.5], popupAnchor: [0, -9],
  });
}

function _makeAeroportoIcon() {
  return L.divIcon({
    html: `<div style="
      background:#b71c1c;color:white;width:26px;height:26px;border-radius:50%;
      border:3px solid white;box-shadow:0 2px 10px rgba(0,0,0,0.5);
      display:flex;align-items:center;justify-content:center;
      font-size:14px;line-height:1;">✈️</div>`,
    className: '',
    iconSize: [26, 26], iconAnchor: [13, 13], popupAnchor: [0, -15],
  });
}

// ── Helpers de rota ─────────────────────────────────────────

function _gmapsLink(lat, lng, label) {
  const url = `https://www.google.com/maps?q=${lat},${lng}`;
  return `<a href="${url}" target="_blank" rel="noopener"
    style="color:#1e88e5;text-decoration:none;font-size:0.78em">${label || '📍 Maps'}</a>`;
}

function _routeLinks(destLat, destLng) {
  if (!_refLat || !_refLng) {
    return `<div style="margin-top:5px">${_gmapsLink(destLat, destLng)}</div>`;
  }
  const d   = calcDistanciaKm(_refLat, _refLng, destLat, destLng);
  const min = Math.round(d / 5 * 60);
  const walkUrl = `https://www.google.com/maps/dir/?api=1&origin=${_refLat},${_refLng}&destination=${destLat},${destLng}&travelmode=walking`;
  const trUrl   = `https://www.google.com/maps/dir/?api=1&origin=${_refLat},${_refLng}&destination=${destLat},${destLng}&travelmode=transit`;
  return `
<div style="margin-top:6px;font-size:0.78em;color:#555">
  📏 <strong>${d.toFixed(1)} km</strong> do hotel · ~${min} min a pé
</div>
<div style="margin-top:4px;display:flex;gap:8px;flex-wrap:wrap">
  <a href="${walkUrl}" target="_blank" rel="noopener" style="color:#1e88e5;text-decoration:none;font-size:0.78em">🚶 A pé</a>
  <a href="${trUrl}"   target="_blank" rel="noopener" style="color:#1e88e5;text-decoration:none;font-size:0.78em">🚇 Transporte</a>
  ${_gmapsLink(destLat, destLng)}
</div>`;
}

// ── Adição de marcadores ────────────────────────────────────

function addMarkerHotel(lat, lng, nome, tipo, infoHtml) {
  if (!leafletMap || !mapLayers.hoteis) return null;
  const marker = L.marker([lat, lng], { icon: _makeHotelIcon(tipo) });
  marker.bindPopup(
    `<strong>🏨 ${nome}</strong>` +
    (infoHtml ? `<br><small style="color:#555">${infoHtml}</small>` : '') +
    `<div style="margin-top:5px">${_gmapsLink(lat, lng)}</div>`,
    { maxWidth: 220 }
  );
  marker.bindTooltip(nome, { permanent: true, direction: 'right', className: 'ml-hotel', offset: [12, 0] });
  mapLayers.hoteis.addLayer(marker);
  return marker;
}

function addMarkerPonto(lat, lng, nome) {
  if (!leafletMap || !mapLayers.atracoes) return null;
  const marker = L.marker([lat, lng], { icon: _makeAtracaoIcon() });
  marker.bindPopup(
    `<strong>🏛️ ${nome}</strong>` + _routeLinks(lat, lng),
    { maxWidth: 230 }
  );
  marker.bindTooltip(nome, { permanent: true, direction: 'right', className: 'ml-atrac', offset: [7, 0] });
  mapLayers.atracoes.addLayer(marker);
  return marker;
}

function addMarkerMetro(lat, lng, nome, linha) {
  if (!leafletMap || !mapLayers.transito) return null;
  const marker = L.marker([lat, lng], { icon: _makeMetroIcon(linha) });
  marker.bindPopup(
    `<strong>🚇 ${nome}</strong>` +
    (linha ? `<br><small style="color:#6a1b9a;font-weight:600">${linha}</small>` : '') +
    _routeLinks(lat, lng),
    { maxWidth: 230 }
  );
  marker.bindTooltip(nome, { permanent: true, direction: 'right', className: 'ml-metro', offset: [10, 0] });
  mapLayers.transito.addLayer(marker);
  return marker;
}

function addMarkerOnibus(lat, lng, nome) {
  if (!leafletMap || !mapLayers.transito) return null;
  const marker = L.marker([lat, lng], { icon: _makeBusIcon() });
  marker.bindPopup(
    `<strong>🚌 ${nome}</strong>` + _routeLinks(lat, lng),
    { maxWidth: 230 }
  );
  marker.bindTooltip(nome, { permanent: true, direction: 'right', className: 'ml-bus', offset: [9, 0] });
  mapLayers.transito.addLayer(marker);
  return marker;
}

function addMarkerAeroporto(lat, lng, nome, info) {
  if (!leafletMap || !mapLayers.aeroporto) return null;
  const marker = L.marker([lat, lng], { icon: _makeAeroportoIcon() });
  // Label abreviada para não poluir
  const labelCurto = nome.replace(/\s*\(.*?\)\s*/g, '').trim();
  marker.bindTooltip(labelCurto, { permanent: true, direction: 'right', className: 'ml-aeroporto', offset: [15, 0] });
  marker.bindPopup(
    `<strong>✈️ ${nome}</strong>` +
    (info ? `<br><small style="color:#555">${info}</small>` : '') +
    `<div style="margin-top:5px">${_gmapsLink(lat, lng)}</div>`,
    { maxWidth: 240 }
  );
  mapLayers.aeroporto.addLayer(marker);
  return marker;
}

// ── Haversine ───────────────────────────────────────────────

function calcDistanciaKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Encaixa a vista nos hotéis + atrações + trânsito (exclui aeroporto, que pode ser distante)
function fitMapToMarkers() {
  if (!leafletMap) return;
  const layers = [];
  [mapLayers.hoteis, mapLayers.atracoes, mapLayers.transito].forEach(lg => {
    if (lg) lg.eachLayer(l => layers.push(l));
  });
  if (layers.length > 1) {
    const group = L.featureGroup(layers);
    leafletMap.fitBounds(group.getBounds().pad(0.12));
  }
}

// Geocoding via Nominatim
async function geocode(endereco) {
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(endereco)}&limit=1`;
    const resp = await fetch(url, { headers: { 'Accept-Language': 'pt-BR,pt,en' } });
    if (!resp.ok) return null;
    const data = await resp.json();
    if (data.length > 0) return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
  } catch (e) {
    console.warn('Geocode error:', e.message);
  }
  return null;
}

// ── Medir rota a pé (OSRM) ─────────────────────────────────

let _routeLayer    = null;
let _medirMarkers  = [];
let _onClickMedir  = null;

function _makeMedirIcon(label) {
  return L.divIcon({
    html: `<div style="
      background:#1565c0;color:white;
      width:24px;height:24px;border-radius:50%;
      border:3px solid white;
      box-shadow:0 2px 10px rgba(0,0,0,0.5);
      display:flex;align-items:center;justify-content:center;
      font-size:11px;font-weight:800;line-height:1;
    ">${label}</div>`,
    className: '',
    iconSize: [24, 24], iconAnchor: [12, 12], popupAnchor: [0, -14],
  });
}

// Decodifica o formato de polyline codificada do Valhalla (precisão 6 casas)
function _decodePolyline6(encoded) {
  const coords = [];
  let index = 0, lat = 0, lng = 0;
  while (index < encoded.length) {
    let b, shift = 0, result = 0;
    do { b = encoded.charCodeAt(index++) - 63; result |= (b & 0x1f) << shift; shift += 5; } while (b >= 32);
    lat += result & 1 ? ~(result >> 1) : result >> 1;
    shift = 0; result = 0;
    do { b = encoded.charCodeAt(index++) - 63; result |= (b & 0x1f) << shift; shift += 5; } while (b >= 32);
    lng += result & 1 ? ~(result >> 1) : result >> 1;
    coords.push([lat / 1e6, lng / 1e6]);
  }
  return coords;
}

async function _fetchWalkingRoute(lat1, lng1, lat2, lng2) {
  // Valhalla (instância pública OSM) — perfil pedestrian:
  // conhece calçadas, passagens, escadarias, praças, etc.
  const resp = await fetch('https://valhalla1.openstreetmap.de/route', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      locations: [{ lon: lng1, lat: lat1 }, { lon: lng2, lat: lat2 }],
      costing: 'pedestrian',
    }),
  });
  if (!resp.ok) throw new Error('HTTP ' + resp.status);
  const data = await resp.json();
  const leg  = data.trip?.legs?.[0];
  if (!leg) throw new Error('Sem rota');

  // Converte polyline codificada → GeoJSON LineString
  const coords = _decodePolyline6(leg.shape);
  const geometry = {
    type: 'LineString',
    coordinates: coords.map(([la, ln]) => [ln, la]), // GeoJSON: [lng, lat]
  };

  return {
    distKm:      leg.summary.length,                   // já em km
    durationMin: Math.round(leg.summary.time / 60),    // tempo real a pé
    geometry,
  };
}

function clearRota() {
  if (_routeLayer) { _routeLayer.remove(); _routeLayer = null; }
  _medirMarkers.forEach(m => m.remove());
  _medirMarkers = [];
}

function desativarMedirRota() {
  if (leafletMap && _onClickMedir) {
    leafletMap.off('click', _onClickMedir);
    _onClickMedir = null;
  }
  if (leafletMap) leafletMap.getContainer().style.cursor = '';
}

// onStatus(htmlMsg, isLoading) — atualiza UI de instrução
// onResult({ distKm, durationMin }) — chamado quando rota é encontrada
// onError(msg) — chamado em caso de falha
function iniciarMedirRota(onStatus, onResult, onError) {
  if (!leafletMap) return;
  clearRota();
  desativarMedirRota();

  let pontoA = null;
  leafletMap.getContainer().style.cursor = 'crosshair';
  onStatus('Clique no mapa para marcar o <strong>ponto A</strong> (origem)', false);

  _onClickMedir = async (e) => {
    const { lat, lng } = e.latlng;

    if (!pontoA) {
      pontoA = { lat, lng };
      const mA = L.marker([lat, lng], { icon: _makeMedirIcon('A'), zIndexOffset: 600 })
        .bindTooltip('Ponto A', { permanent: true, direction: 'top', offset: [0, -14] })
        .addTo(leafletMap);
      _medirMarkers.push(mA);
      onStatus('Agora clique no <strong>ponto B</strong> (destino)', false);

    } else {
      // Ponto B — calcula rota
      const mB = L.marker([lat, lng], { icon: _makeMedirIcon('B'), zIndexOffset: 600 })
        .bindTooltip('Ponto B', { permanent: true, direction: 'top', offset: [0, -14] })
        .addTo(leafletMap);
      _medirMarkers.push(mB);

      desativarMedirRota(); // para de escutar cliques
      onStatus('⏳ Calculando rota...', true);

      try {
        const result = await _fetchWalkingRoute(pontoA.lat, pontoA.lng, lat, lng);

        if (_routeLayer) _routeLayer.remove();
        _routeLayer = L.geoJSON(result.geometry, {
          style: { color: '#1565c0', weight: 5, opacity: 0.82, dashArray: '12,6' },
        }).addTo(leafletMap);

        // Ajusta zoom para mostrar a rota completa
        const bounds = _routeLayer.getBounds()
          .extend([pontoA.lat, pontoA.lng])
          .extend([lat, lng]);
        leafletMap.fitBounds(bounds.pad(0.15));

        onResult(result);
      } catch (err) {
        console.warn('OSRM error:', err.message);
        onError('Não foi possível calcular a rota. Verifique sua conexão e tente novamente.');
      }
    }
  };

  leafletMap.on('click', _onClickMedir);
}
