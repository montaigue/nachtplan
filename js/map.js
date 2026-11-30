// Live map with Leaflet (loaded as a global `L` from cdnjs in index.html) and OpenStreetMap tiles.
import { distanceKm, locationErrorMessage, berlinToday, nextEvent, dayLabel, actsOf } from './logic.js';

const SCENE_COLOR = { 'queer-led': '#ff7ac8', 'queer-friendly': '#b49bff', 'mixed': '#6fc3ff' };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let watchId = null;
let current = null;

/** Stop location tracking and remove the map. Called by the router when leaving the map. */
export function stopMap() {
  if (watchId != null) { navigator.geolocation?.clearWatch(watchId); watchId = null; }
  if (current) { current.remove(); current = null; }
}

/**
 * renderMap(el, clubs, { focusId, locateButton, note })
 * Pins coloured by scene; popups link to #club-<id>; "Show where I am" adds a blue dot and distances.
 */
export function renderMap(el, clubs, { focusId = null, locateButton = null, note = null } = {}) {
  if (typeof L === 'undefined') throw new Error('Leaflet not loaded');
  stopMap();
  const map = L.map(el, { zoomControl: true }).setView([52.507, 13.42], 12);
  current = map;
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  let me = null;
  const popupHtml = c => {
    const dist = me ? ` · <span class="mono">${distanceKm(me.lat, me.lng, c.lat, c.lng).toFixed(1)} km</span>` : '';
    const today = berlinToday();
    const e = nextEvent(c, today);
    const what = e ? `${dayLabel(e.date, today)}: ${e.title}` : 'No line-up published this week';
    const first = e ? actsOf(e)[0] : null;
    return `<b>${esc(c.name)}</b><br><span style="color:#98a0c0">${esc(what)}${dist}</span>${first ? `<br>${esc(first)}` : ''}<br><a href="#club-${c.id}">See club →</a>`;
  };

  const markers = {};
  for (const c of clubs) {
    markers[c.id] = L.circleMarker([c.lat, c.lng], {
      radius: 9, color: '#0f1220', weight: 2, fillColor: SCENE_COLOR[c.scene], fillOpacity: 0.95
    }).addTo(map).bindPopup(() => popupHtml(c));
  }

  if (focusId && markers[focusId]) {
    const c = clubs.find(x => x.id === focusId);
    map.setView([c.lat, c.lng], 15);
    markers[focusId].openPopup();
  }

  // The map container is sized by CSS after insertion; make Leaflet re-measure.
  setTimeout(() => map.invalidateSize(), 50);

  if (locateButton) {
    locateButton.onclick = () => {
      if (!('geolocation' in navigator)) { if (note) note.textContent = 'Location off: your browser doesn\'t support it.'; return; }
      if (watchId != null) return; // already tracking
      if (note) note.textContent = 'Finding you…';
      let meMarker = null, first = true;
      watchId = navigator.geolocation.watchPosition(pos => {
        me = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        if (!meMarker) {
          meMarker = L.marker([me.lat, me.lng], { icon: L.divIcon({ className: '', html: '<div class="me-dot"></div>', iconSize: [18, 18] }) }).addTo(map).bindPopup('You are here');
        } else meMarker.setLatLng([me.lat, me.lng]);
        const nearest = clubs.map(c => ({ c, d: distanceKm(me.lat, me.lng, c.lat, c.lng) })).sort((a, b) => a.d - b.d)[0];
        if (note) note.textContent = `Nearest: ${nearest.c.name}, ${nearest.d.toFixed(1)} km away`;
        if (first) { map.setView([me.lat, me.lng], 14); first = false; }
      }, err => {
        const msg = locationErrorMessage(err?.code, me != null);
        if (msg && note) note.textContent = msg;
        if (err?.code === 1) { navigator.geolocation.clearWatch(watchId); watchId = null; }
      }, { enableHighAccuracy: true, maximumAge: 30000, timeout: 15000 });
    };
  }
  return map;
}
