// ============================================================
// map.js — Leaflet: mapa, marcadores, distâncias, geocoding
// ============================================================

let leafletMap = null;
let markersLayer = null;

function initMap(containerId, lat, lng, zoom) {
  if (leafletMap) {
    leafletMap.remove();
    leafletMap = null;
    markersLayer = null;
  }
  leafletMap = L.map(containerId).setView([lat, lng], zoom || 13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19
  }).addTo(leafletMap);
  markersLayer = L.layerGroup().addTo(leafletMap);
  return leafletMap;
}

function clearMarkers() {
  if (markersLayer) markersLayer.clearLayers();
}

function _makeCircleIcon(color, size) {
  return L.divIcon({
    html: `<div style="
      background:${color};
      width:${size}px;height:${size}px;
      border-radius:50%;
      border:2.5px solid white;
      box-shadow:0 2px 6px rgba(0,0,0,0.35);
    "></div>`,
    className: '',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -(size / 2)]
  });
}

function addMarkerHotel(lat, lng, nome, tipo, infoHtml) {
  if (!leafletMap || !markersLayer) return null;
  const colors = { confirmado: '#1e88e5', candidato: '#43a047' };
  const icon = _makeCircleIcon(colors[tipo] || '#1e88e5', 16);
  const marker = L.marker([lat, lng], { icon });
  marker.bindPopup(`<strong>${nome}</strong>${infoHtml ? '<br><small>' + infoHtml + '</small>' : ''}`);
  markersLayer.addLayer(marker);
  return marker;
}

function addMarkerPonto(lat, lng, nome) {
  if (!leafletMap || !markersLayer) return null;
  const icon = _makeCircleIcon('#FF9800', 11);
  const marker = L.marker([lat, lng], { icon });
  marker.bindPopup(`<strong>📍 ${nome}</strong>`);
  markersLayer.addLayer(marker);
  return marker;
}

// Haversine — distância em km entre dois pontos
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

function fitMapToMarkers() {
  if (!leafletMap || !markersLayer) return;
  const layers = [];
  markersLayer.eachLayer(l => layers.push(l));
  if (layers.length > 1) {
    const group = L.featureGroup(layers);
    leafletMap.fitBounds(group.getBounds().pad(0.15));
  }
}

// Geocoding via Nominatim (requer internet)
async function geocode(endereco) {
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(endereco)}&limit=1`;
    const resp = await fetch(url, {
      headers: { 'Accept-Language': 'pt-BR,pt,en' }
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    if (data.length > 0) {
      return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
    }
  } catch (e) {
    console.warn('Geocode error:', e.message);
  }
  return null;
}
