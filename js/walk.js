// On-site walk-along mode. Location is read with the browser's Geolocation API and
// used only inside this page: it is never sent, stored or logged.
import { STOPS, THEMES, ROUTE } from './data.js';
import { toXZ, STREETS, BOUNDS, distM, bearing, dirName } from './map.js';
import { store } from './storage.js';

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ARRIVE_M = 35, LEAVE_M = 60;
const no = id => ROUTE.indexOf(id) + 1;
const byId = Object.fromEntries(STOPS.map(s => [s.id, s]));

export function createOnsite({ onOpen, toast }) {
  let watch = null, me = null, zoom = false, live = false;
  const notified = new Set();
  const svg = $('#onsiteMap');
  // frame the stops, not the whole modelled area, so the dots stay big enough to tap
  const sx = STOPS.map(s => toXZ(s.lat, s.lng)), M = 55;
  const x0 = Math.min(...sx.map(p => p.x)) - M, x1 = Math.max(...sx.map(p => p.x)) + M;
  const z0 = Math.min(...sx.map(p => p.z)) - M, z1 = Math.max(...sx.map(p => p.z)) + M;
  const FULL = [x0, z0, x1 - x0, z1 - z0];

  function drawMap() {
    const streets = STREETS.map(s => {
      const d = s.pts.map(([la, ln], i) => { const p = toXZ(la, ln); return `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.z.toFixed(1)}`; }).join(' ');
      return `<path d="${d}" class="st ${s.kind}${s.reclaimed ? ' rec' : ''}" stroke-width="${Math.max(s.w, 6)}"/>`;
    }).join('');
    const stops = ROUTE.map(id => {
      const s = byId[id], p = toXZ(s.lat, s.lng);
      return `<g class="sp" data-id="${id}" transform="translate(${p.x.toFixed(1)} ${p.z.toFixed(1)})" tabindex="0" role="button" aria-label="第${no(id)}站 ${esc(s.zh)}">
        <circle r="22" fill="${THEMES[s.theme].color}"/><text y="7.5" text-anchor="middle">${no(id)}</text></g>`;
    }).join('');
    svg.innerHTML = `<g class="streets">${streets}</g><g class="stops">${stops}</g><g id="meG" hidden><circle id="meAcc" class="acc" r="20"/><circle class="me" r="13"/></g>`;
    svg.querySelectorAll('.sp').forEach(g => {
      g.addEventListener('click', () => onOpen(g.dataset.id));
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(g.dataset.id); } });
    });
    setView();
  }
  function setView() {
    let vb = FULL;
    if (zoom && me) { const p = toXZ(me.lat, me.lng); vb = [p.x - 160, p.z - 160, 320, 320]; }
    svg.setAttribute('viewBox', vb.map(n => n.toFixed(1)).join(' '));
  }

  function renderList() {
    const done = new Set(store.done()), arrived = store.get().arrived || {};
    const rows = ROUTE.map(id => {
      const s = byId[id];
      const d = me ? distM(me, s) : null;
      return { s, d, dir: me ? dirName(bearing(me, s)) : null };
    });
    if (me) rows.sort((a, b) => a.d - b.d);
    $('#nearList').innerHTML = rows.map(({ s, d, dir }) => `
      <li class="${done.has(s.id) ? 'done' : ''}" style="--c:${THEMES[s.theme].color}">
        <span class="nl-no">${no(s.id)}</span>
        <span class="nl-text"><span class="nl-zh">${esc(s.zh)}</span>
          <span class="nl-meta">${d != null ? `约${d < 1000 ? Math.round(d / 10) * 10 + '米' : (d / 1000).toFixed(1) + '公里'}，在你的${dir[0]}边<span class="en" lang="en"> · about ${Math.round(d / 10) * 10} m ${dir[1]}</span>` : esc(THEMES[s.theme].zh)}${arrived[s.id] ? ' · 到过' : ''}</span></span>
        <span class="nl-act">
          <button type="button" class="btn small" data-act="here" data-id="${s.id}">我到了</button>
          <button type="button" class="btn small btn-primary" data-act="open" data-id="${s.id}">打开</button>
        </span>
      </li>`).join('');
    $('#nearList').querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      if (b.dataset.act === 'open') onOpen(b.dataset.id); else arrive(b.dataset.id, true);
    }));
  }

  function arrive(id, manual = false) {
    const s = byId[id];
    store.put('arrived', id, true);
    $('#arriveKicker').textContent = manual ? `第${no(id)}站` : `你到了第${no(id)}站`;
    $('#arriveTitle').textContent = s.zh;
    const look = store.get().look[id] || [];
    $('#arriveLook').innerHTML = s.look.map((l, i) => `<li><label><input type="checkbox" data-i="${i}" ${look[i] ? 'checked' : ''}><span>${esc(l.zh)}<span class="en" lang="en">${esc(l.en)}</span></span></label></li>`).join('');
    $('#arriveLook').querySelectorAll('input').forEach(cb => cb.addEventListener('change', () => {
      const arr = [...(store.get().look[id] || [])]; arr[+cb.dataset.i] = cb.checked; store.put('look', id, arr);
    }));
    $('#arriveOpen').onclick = () => { $('#arriveCard').hidden = true; onOpen(id); };
    $('#arriveCard').hidden = false;
    if (!manual && navigator.vibrate) navigator.vibrate([120, 60, 120]);
    $('#arriveOpen').focus();
    renderList();
  }
  $('#arriveClose').addEventListener('click', () => { $('#arriveCard').hidden = true; });

  function onPos(pos) {
    const { latitude: lat, longitude: lng, accuracy } = pos.coords;
    me = { lat, lng };
    const p = toXZ(lat, lng);
    const inArea = lat > BOUNDS.latMin - 0.003 && lat < BOUNDS.latMax + 0.003 && lng > BOUNDS.lngMin - 0.003 && lng < BOUNDS.lngMax + 0.003;
    const g = svg.querySelector('#meG');
    if (g) { g.removeAttribute('hidden'); g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.z.toFixed(1)})`); svg.querySelector('#meAcc').setAttribute('r', Math.min(accuracy, 200).toFixed(0)); }
    let msg = `定位中，误差约${Math.round(accuracy)}米。`;
    if (accuracy > 50) msg += '定位不太准，可以用“我到了”。';
    if (!inArea) msg = '你好像不在牛车水附近。到了以后，距离和提醒才有用。';
    $('#geoStatus').innerHTML = esc(msg) + (inArea ? `<span class="en" lang="en"> Accuracy about ${Math.round(accuracy)} m.</span>` : '<span class="en" lang="en"> You seem to be away from Chinatown.</span>');
    setView();
    renderList();
    if (!inArea || accuracy > 80) return;
    for (const s of STOPS) {
      const d = distM(me, s);
      if (d <= ARRIVE_M && !notified.has(s.id)) { notified.add(s.id); if ($('#arriveCard').hidden) arrive(s.id); }
      else if (d > LEAVE_M) notified.delete(s.id);
    }
  }
  function onErr(err) {
    const m = err.code === 1 ? '没有得到定位权限。你还是可以用“我到了”手动打卡。' : '暂时拿不到位置。可以到空旷一点的地方再试，或用“我到了”。';
    $('#geoStatus').innerHTML = esc(m) + `<span class="en" lang="en"> ${err.code === 1 ? 'Location permission was not given. You can still check in by hand.' : 'Location is unavailable right now. Try a more open spot, or check in by hand.'}</span>`;
  }
  function start() {
    showLive();
    if (!('geolocation' in navigator)) { onErr({ code: 2 }); return; }
    $('#geoStatus').textContent = '正在定位……';
    $('#geoStop').innerHTML = '停止定位<span class="gl" lang="en">Stop location</span>';
    watch = navigator.geolocation.watchPosition(onPos, onErr, { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 });
  }
  function stop() {
    if (watch != null) navigator.geolocation.clearWatch(watch);
    watch = null; me = null;
    const g = svg.querySelector('#meG'); if (g) g.setAttribute('hidden', '');
    $('#geoStatus').innerHTML = '定位已停止。<span class="en" lang="en">Location stopped.</span>';
    $('#geoStop').innerHTML = '开始定位<span class="gl" lang="en">Start location</span>';
    zoom = false; $('#mapZoom').setAttribute('aria-pressed', 'false'); setView(); renderList();
  }
  function showLive() { live = true; $('#onsiteIntro').hidden = true; $('#onsiteLive').hidden = false; drawMap(); renderList(); }

  $('#geoStart').addEventListener('click', start);
  $('#geoSkip').addEventListener('click', () => { showLive(); $('#geoStop').innerHTML = '开始定位<span class="gl" lang="en">Start location</span>'; $('#geoStatus').innerHTML = '没有使用定位。走到每一站时，按“我到了”。<span class="en" lang="en">Location is off. Tap “我到了” at each stop.</span>'; });
  $('#geoStop').addEventListener('click', () => { if (watch != null) stop(); else start(); });
  $('#mapZoom').addEventListener('click', () => {
    if (!me) { toast('先开始定位，才能放大到你附近。'); return; }
    zoom = !zoom; $('#mapZoom').setAttribute('aria-pressed', String(zoom)); setView();
  });

  return {
    show() { if (live) { drawMap(); renderList(); } },
    // Leaving On-site mode stops location tracking, so the phone never tracks in the background.
    hide() { if (watch != null) stop(); $('#arriveCard').hidden = true; }
  };
}
