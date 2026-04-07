// ============================================================
// map.js — Diário de Bordo: Leaflet (adaptado de hospedagem/map.js)
// Mesmos tile providers, mesma lógica de ícones
// ============================================================

let leafletMap = null;
let mapLayers  = { hotel: null, atracoes: null, transporte: null, restaurantes: null, compras: null };
let layerControl = null;

// ── Inicialização ───────────────────────────────────────────

function initMap(containerId, lat, lng, zoom) {
  if (leafletMap) { leafletMap.remove(); leafletMap = null; layerControl = null; }

  mapLayers = {
    hotel:       L.layerGroup(),
    atracoes:    L.layerGroup(),
    transporte:  L.layerGroup(),
    restaurantes:L.layerGroup(),
    compras:     L.layerGroup(),
  };

  const attr_carto = '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> © <a href="https://carto.com/">CARTO</a>';
  const attr_esri  = 'Tiles © Esri';

  const layerPositron = L.tileLayer(
    'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
    { attribution: attr_carto, subdomains: 'abcd', maxZoom: 20 }
  );
  const layerPositronNoLabels = L.tileLayer(
    'https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png',
    { attribution: attr_carto, subdomains: 'abcd', maxZoom: 20 }
  );
  const layerDark = L.tileLayer(
    'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    { attribution: attr_carto, subdomains: 'abcd', maxZoom: 20 }
  );
  const layerOSM = L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    { attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>', maxZoom: 19 }
  );
  const layerSatelite = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    { attribution: attr_esri, maxZoom: 19 }
  );

  leafletMap = L.map(containerId, { layers: [layerPositron] }).setView([lat, lng], zoom || 14);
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
      '🏨 Hotel':          mapLayers.hotel,
      '🏛️ Atrações':       mapLayers.atracoes,
      '🚇 Transporte':     mapLayers.transporte,
      '🍽️ Restaurantes':   mapLayers.restaurantes,
      '🛍️ Compras':        mapLayers.compras,
    },
    { position: 'topright', collapsed: true }
  ).addTo(leafletMap);

  return leafletMap;
}

function clearMarkers() {
  Object.values(mapLayers).forEach(l => { if (l) l.clearLayers(); });
}

// ── Ícones ─────────────────────────────────────────────────

function _makeHotelIcon() {
  return L.divIcon({
    html: `<div style="
      background:#1565c0;width:18px;height:18px;
      border-radius:50%;border:3px solid white;
      box-shadow:0 2px 8px rgba(0,0,0,0.45);"></div>`,
    className: '',
    iconSize: [18, 18],
    iconAnchor: [9, 9],
    popupAnchor: [0, -11],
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

function _makeMetroIcon() {
  return L.divIcon({
    html: `<div style="
      background:#6a1b9a;color:white;width:18px;height:18px;border-radius:4px;
      border:2px solid white;box-shadow:0 1px 5px rgba(0,0,0,0.4);
      display:flex;align-items:center;justify-content:center;
      font-size:9px;font-weight:700;line-height:1;">M</div>`,
    className: '',
    iconSize: [18, 18], iconAnchor: [9, 9], popupAnchor: [0, -11],
  });
}

function _makeRestauranteIcon() {
  return L.divIcon({
    html: `<div style="
      background:#2e7d32;color:white;width:14px;height:14px;border-radius:3px;
      border:2px solid white;box-shadow:0 1px 4px rgba(0,0,0,0.35);
      display:flex;align-items:center;justify-content:center;
      font-size:8px;font-weight:700;line-height:1;">R</div>`,
    className: '',
    iconSize: [14, 14], iconAnchor: [7, 7], popupAnchor: [0, -8],
  });
}

function _makeCompraIcon() {
  return L.divIcon({
    html: `<div style="
      background:#ad1457;color:white;width:14px;height:14px;border-radius:3px;
      border:2px solid white;box-shadow:0 1px 4px rgba(0,0,0,0.35);
      display:flex;align-items:center;justify-content:center;
      font-size:8px;font-weight:700;line-height:1;">$</div>`,
    className: '',
    iconSize: [14, 14], iconAnchor: [7, 7], popupAnchor: [0, -8],
  });
}

// ── Link Google Maps ────────────────────────────────────────

function _gmapsLink(lat, lng, label) {
  const url = `https://www.google.com/maps?q=${lat},${lng}`;
  return `<a href="${url}" target="_blank" rel="noopener"
    style="color:#1e88e5;text-decoration:none;font-size:0.78em">${label || '📍 Maps'}</a>`;
}

// ── Adição de marcadores ────────────────────────────────────

function addMarkerPonto(ponto) {
  if (!leafletMap) return null;

  const { nome, lat, lng, tipo } = ponto;
  if (!lat || !lng) return null;

  let marker, layer, cssClass;

  switch (tipo) {
    case 'hotel':
      marker   = L.marker([lat, lng], { icon: _makeHotelIcon() });
      layer    = mapLayers.hotel;
      cssClass = 'ml-hotel';
      marker.bindPopup(
        `<strong>🏨 ${nome}</strong><br>${_gmapsLink(lat, lng)}`,
        { maxWidth: 220 }
      );
      break;

    case 'metro':
      marker   = L.marker([lat, lng], { icon: _makeMetroIcon() });
      layer    = mapLayers.transporte;
      cssClass = 'ml-metro';
      marker.bindPopup(
        `<strong>🚇 ${nome}</strong><br>${_gmapsLink(lat, lng)}`,
        { maxWidth: 220 }
      );
      break;

    case 'restaurante':
      marker   = L.marker([lat, lng], { icon: _makeRestauranteIcon() });
      layer    = mapLayers.restaurantes;
      cssClass = 'ml-restaurante';
      marker.bindPopup(
        `<strong>🍽️ ${nome}</strong><br>${_gmapsLink(lat, lng)}`,
        { maxWidth: 220 }
      );
      break;

    case 'compra':
      marker   = L.marker([lat, lng], { icon: _makeCompraIcon() });
      layer    = mapLayers.compras;
      cssClass = 'ml-compra';
      marker.bindPopup(
        `<strong>🛍️ ${nome}</strong><br>${_gmapsLink(lat, lng)}`,
        { maxWidth: 220 }
      );
      break;

    default: // atracao
      marker   = L.marker([lat, lng], { icon: _makeAtracaoIcon() });
      layer    = mapLayers.atracoes;
      cssClass = 'ml-atrac';
      marker.bindPopup(
        `<strong>🏛️ ${nome}</strong><br>${_gmapsLink(lat, lng)}`,
        { maxWidth: 230 }
      );
      break;
  }

  marker.bindTooltip(nome, { permanent: true, direction: 'right', className: cssClass, offset: [10, 0] });
  layer.addLayer(marker);
  return marker;
}

// Encaixa a vista em todos os marcadores
function fitMapToMarkers() {
  if (!leafletMap) return;
  const layers = [];
  Object.values(mapLayers).forEach(lg => {
    if (lg) lg.eachLayer(l => layers.push(l));
  });
  if (layers.length > 1) {
    const group = L.featureGroup(layers);
    leafletMap.fitBounds(group.getBounds().pad(0.12));
  }
}

// ── Roteamento ───────────────────────────────────────────────

let _rotaLayer = null;

// Decoder polyline6 (Valhalla usa precisão 1e-6)
function _decodePolyline6(encoded) {
  const coords = [];
  let index = 0, lat = 0, lng = 0;
  while (index < encoded.length) {
    let result = 1, shift = 0, b;
    do {
      b = encoded.charCodeAt(index++) - 63 - 1;
      result += b << shift;
      shift += 5;
    } while (b >= 0x1f);
    lat += (result & 1) !== 0 ? ~(result >> 1) : (result >> 1);
    result = 1; shift = 0;
    do {
      b = encoded.charCodeAt(index++) - 63 - 1;
      result += b << shift;
      shift += 5;
    } while (b >= 0x1f);
    lng += (result & 1) !== 0 ? ~(result >> 1) : (result >> 1);
    coords.push([lng * 1e-6, lat * 1e-6]); // GeoJSON: [lng, lat]
  }
  return { type: 'LineString', coordinates: coords };
}

async function fetchRotaApe(lat1, lng1, lat2, lng2) {
  const body = {
    locations: [{ lon: lng1, lat: lat1 }, { lon: lng2, lat: lat2 }],
    costing: 'pedestrian',
  };
  const res = await fetch('https://valhalla1.openstreetmap.de/route', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error('Valhalla error ' + res.status);
  const data = await res.json();
  const leg = data.trip.legs[0];
  return {
    distKm:      leg.summary.length,
    durationMin: Math.round(leg.summary.time / 60),
    geometry:    _decodePolyline6(leg.shape),
  };
}

async function fetchRotaCarro(lat1, lng1, lat2, lng2) {
  const url = `https://router.project-osrm.org/route/v1/driving/${lng1},${lat1};${lng2},${lat2}?overview=full&geometries=geojson`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('OSRM error ' + res.status);
  const data = await res.json();
  const route = data.routes[0];
  return {
    distKm:      route.distance / 1000,
    durationMin: Math.round(route.duration / 60),
    geometry:    route.geometry,
  };
}

function clearRotaDesenho() {
  if (_rotaLayer) { _rotaLayer.remove(); _rotaLayer = null; }
}

async function desenharRota(lat1, lng1, lat2, lng2, modo, onStatus, onResult, onError) {
  clearRotaDesenho();
  onStatus('⏳ Calculando…');
  try {
    const result = modo === 'ape'
      ? await fetchRotaApe(lat1, lng1, lat2, lng2)
      : await fetchRotaCarro(lat1, lng1, lat2, lng2);
    const cor  = modo === 'ape' ? '#43a047' : '#e53935';
    const dash = modo === 'ape' ? '8,4' : null;
    const style = { color: cor, weight: 5, opacity: 0.82 };
    if (dash) style.dashArray = dash;
    _rotaLayer = L.geoJSON(result.geometry, { style }).addTo(leafletMap);
    leafletMap.fitBounds(_rotaLayer.getBounds().pad(0.15));
    onResult(result);
  } catch (e) {
    onError('Não foi possível traçar a rota. Verifique a conexão.');
  }
}

async function fetchRotaApeMulti(pontos) {
  const locations = pontos.map(p => ({ lon: p.lng, lat: p.lat }));
  const body = { locations, costing: 'pedestrian' };
  const res = await fetch('https://valhalla1.openstreetmap.de/route', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error('Valhalla error ' + res.status);
  const data = await res.json();
  const allCoords = [];
  for (const leg of data.trip.legs) {
    allCoords.push(..._decodePolyline6(leg.shape).coordinates);
  }
  const s = data.trip.summary;
  return { distKm: s.length, durationMin: Math.round(s.time / 60),
           geometry: { type: 'LineString', coordinates: allCoords } };
}

async function fetchRotaCarroMulti(pontos) {
  const coords = pontos.map(p => `${p.lng},${p.lat}`).join(';');
  const url = `https://router.project-osrm.org/route/v1/driving/${coords}?overview=full&geometries=geojson`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('OSRM error ' + res.status);
  const data = await res.json();
  const route = data.routes[0];
  return { distKm: route.distance / 1000, durationMin: Math.round(route.duration / 60),
           geometry: route.geometry };
}

async function desenharRotaCompleta(pontos, modo, onStatus, onResult, onError) {
  clearRotaDesenho();
  onStatus('⏳ Calculando rota completa…');
  try {
    const result = modo === 'ape'
      ? await fetchRotaApeMulti(pontos)
      : await fetchRotaCarroMulti(pontos);
    const cor  = modo === 'ape' ? '#43a047' : '#e53935';
    const dash = modo === 'ape' ? '8,4' : null;
    const style = { color: cor, weight: 5, opacity: 0.82 };
    if (dash) style.dashArray = dash;
    _rotaLayer = L.geoJSON(result.geometry, { style }).addTo(leafletMap);
    leafletMap.fitBounds(_rotaLayer.getBounds().pad(0.15));
    onResult(result);
  } catch (e) {
    onError('Não foi possível traçar a rota completa.');
  }
}

// Haversine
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
