import { STOPS, THEMES, ROUTE, REFLECTION, SOURCES, ARTIST_SITE, PHOTOS } from './data.js';
import { store } from './storage.js';
import { createOnsite } from './walk.js';

const $ = s => document.querySelector(s);
const byId = Object.fromEntries(STOPS.map(s => [s.id, s]));
const order = ROUTE.map(id => byId[id]);
const no = id => ROUTE.indexOf(id) + 1;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const inTheme = (s, t) => !t || s.theme === t || (s.also || []).includes(t);
const touch = window.matchMedia('(pointer: coarse)').matches;
// credit line for the real photo on this stop's 3D building, if it has one
function photoCredit(id) {
  const p = PHOTOS[id]; if (!p) return '';
  return `<p class="photo-credit">3D 模型上的建筑照片${p.night ? '（夜景）' : ''}：<a href="${p.page}" target="_blank" rel="noopener" lang="en">“${esc(p.title)}”</a>，<span lang="en">${esc(p.author)}</span>，<a href="${p.lic[1]}" target="_blank" rel="noopener" lang="en">${esc(p.lic[0])}</a>。经过裁剪、抠图和缩小。
    <span class="en" lang="en">Building photo on the 3D model${p.night ? ' (taken at night)' : ''}: “${esc(p.title)}” by ${esc(p.author)}, ${esc(p.lic[0])}, via Wikimedia Commons. Cropped, cut out and resized.</span></p>`;
}

let scene = null, current = null, filter = null, mode = 'overview';

// ── English support ──
function setEN(on) {
  document.body.classList.toggle('en-on', on);
  $('#enToggle').setAttribute('aria-pressed', String(on));
  store.set('en', on);
}
$('#enToggle').addEventListener('click', () => setEN(!document.body.classList.contains('en-on')));
setEN(!!store.get().en);

// ── toast ──
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600); }

// ── trail list ──
function renderFilters() {
  const f = $('#filters');
  const items = [[null, '全部', 'All'], ...Object.entries(THEMES).map(([k, t]) => [k, t.zh, t.en])];
  f.innerHTML = items.map(([k, zh, en]) => `<button type="button" class="filter" data-k="${k || ''}" aria-pressed="${(k || null) === filter}" style="--c:${k ? THEMES[k].color : 'var(--jade)'}">${zh}<span class="gl" lang="en">${en}</span></button>`).join('');
  f.querySelectorAll('.filter').forEach(b => b.addEventListener('click', () => { filter = b.dataset.k || null; renderFilters(); renderList(); scene && scene.setFilter(filter); }));
}
function renderList() {
  const done = new Set(store.done());
  const intro = filter ? `<li class="theme-intro"><p>${esc(THEMES[filter].introZh)}</p><p class="en" lang="en">${esc(THEMES[filter].introEn)}</p></li>` : '';
  $('#stopList').innerHTML = intro + order.filter(s => inTheme(s, filter)).map(s => `
    <li><button type="button" class="stop-item ${done.has(s.id) ? 'done' : ''} ${current === s.id ? 'cur' : ''}" data-id="${s.id}" style="--c:${THEMES[s.theme].color}">
      <span class="si-no">${done.has(s.id) ? '<svg aria-hidden="true"><use href="#i-check"/></svg><span class="sr">已完成 </span>' : no(s.id)}</span>
      <span class="si-text"><span class="si-zh">${esc(s.zh)}</span><span class="si-en" lang="en">${esc(s.en)}</span></span>
    </button></li>`).join('');
  $('#stopList').querySelectorAll('.stop-item').forEach(b => b.addEventListener('click', () => openStop(b.dataset.id, { fly: true })));
  const n = done.size;
  $('#progressText').textContent = `${n} / ${STOPS.length}`;
  $('#progressBar').style.width = `${(n / STOPS.length) * 100}%`;
  scene && scene.setVisited(done);
}
$('#trailHandle').addEventListener('click', () => {
  const open = $('#trail').classList.toggle('open');
  $('#trailHandle').setAttribute('aria-expanded', String(open));
});

// ── stop panel ──
const FLAG_TEXT = {
  'heritage-centre-2027': ['牛车水原貌馆从2027年1月12日起闭馆维修。出发前请先查看最新开放消息。', 'The Chinatown Heritage Centre closes for maintenance from 12 January 2027. Check before you go.']
};
function paraBlock(zh, en, i) {
  return `<div class="para"><p>${esc(zh)}</p><button type="button" class="en-peek" aria-expanded="false" aria-controls="en-${i}"><span lang="en">EN</span></button><p class="en" lang="en" id="en-${i}">${esc(en)}</p></div>`;
}
function openStop(id, { fly = false } = {}) {
  const s = byId[id], st = store.get(), th = THEMES[s.theme];
  current = id;
  const panel = $('#stopPanel');
  panel.style.setProperty('--c', th.color);
  $('#stopNo').textContent = no(id);
  $('#stopTheme').innerHTML = `${esc(th.zh)}<span class="gl" lang="en">${esc(th.en)}</span>`;
  $('#stopTitle').textContent = s.zh;
  $('#stopTitleEn').textContent = s.en;
  const look = st.look[id] || [];
  const answered = st.quiz[id];
  const flags = (s.flags || []).filter(f => FLAG_TEXT[f]);
  const isMural = s.theme === 'mural';
  $('#stopBody').innerHTML = `
    <p class="where"><svg aria-hidden="true"><use href="#i-pin"/></svg><span lang="en">${esc(s.where)}</span>${s.year ? `<span class="year">${esc(s.year)}</span>` : ''}<a class="streetview" href="https://www.google.com/maps/@?api=1&amp;map_action=pano&amp;viewpoint=${s.lat},${s.lng}" target="_blank" rel="noopener">看街景<span class="gl" lang="en">Street View</span></a></p>
    ${flags.map(f => `<p class="notice">${esc(FLAG_TEXT[f][0])}<span class="en" lang="en">${esc(FLAG_TEXT[f][1])}</span></p>`).join('')}
    <section aria-labelledby="h-story"><h3 id="h-story">故事<span class="gl" lang="en">Story</span></h3>
      ${s.storyZh.map((p, i) => paraBlock(p, s.storyEn[i], i)).join('')}
    </section>
    ${isMural ? `<p class="notice soft">${esc(THEMES.mural.noteZh)}<span class="en" lang="en">${esc(THEMES.mural.noteEn)}</span> <a href="${ARTIST_SITE}" target="_blank" rel="noopener">叶耀宗的网站<span class="gl" lang="en">Artist's site</span></a></p>` : ''}
    <section aria-labelledby="h-words"><h3 id="h-words">词语<span class="gl" lang="en">Words</span></h3>
      <dl class="words">${s.words.map(w => `<div><dt>${esc(w.zh)}</dt><dd class="py" lang="zh-Latn-pinyin">${esc(w.py)}</dd><dd class="wen" lang="en">${esc(w.en)}</dd></div>`).join('')}</dl>
    </section>
    <section aria-labelledby="h-look"><h3 id="h-look">找一找<span class="gl" lang="en">Look for</span></h3>
      <ul class="look">${s.look.map((l, i) => `<li><label><input type="checkbox" data-i="${i}" ${look[i] ? 'checked' : ''}><span>${esc(l.zh)}<span class="en" lang="en">${esc(l.en)}</span></span></label></li>`).join('')}</ul>
    </section>
    <section aria-labelledby="h-quiz"><h3 id="h-quiz">小测验<span class="gl" lang="en">Quick check</span></h3>
      <p class="q">${esc(s.quiz.qZh)}<span class="en" lang="en">${esc(s.quiz.qEn)}</span></p>
      <div class="opts" role="group" aria-labelledby="h-quiz">${s.quiz.options.map((o, i) => `<button type="button" class="opt" data-i="${i}">${esc(o.zh)}<span class="en" lang="en">${esc(o.en)}</span></button>`).join('')}</div>
      <p class="feedback" id="quizFb" aria-live="polite"></p>
    </section>
    <section aria-labelledby="h-think"><h3 id="h-think">想一想<span class="gl" lang="en">Think</span></h3>
      <label class="q" for="think">${esc(s.think.zh)}<span class="en" lang="en">${esc(s.think.en)}</span></label>
      <textarea id="think" rows="4" placeholder="用中文写下你的想法……">${esc(st.think[id] || '')}</textarea>
      <p class="hint">只保存在这台设备上。<span class="en" lang="en">Saved on this device only.</span></p>
    </section>
    <details class="sources"><summary>资料来源<span class="gl" lang="en">Sources</span></summary>
      <ul>${s.sources.map(k => `<li><a href="${SOURCES[k][1]}" target="_blank" rel="noopener" lang="en">${esc(SOURCES[k][0])}</a></li>`).join('')}</ul>
      ${photoCredit(id)}
    </details>`;
  const body = $('#stopBody');
  body.querySelectorAll('.en-peek').forEach(b => b.addEventListener('click', () => { const open = b.parentElement.classList.toggle('peek'); b.setAttribute('aria-expanded', String(open)); }));
  body.querySelectorAll('.look input').forEach(cb => cb.addEventListener('change', () => {
    const arr = [...(store.get().look[id] || [])]; arr[+cb.dataset.i] = cb.checked; store.put('look', id, arr);
  }));
  body.querySelector('#think').addEventListener('input', e => store.put('think', id, e.target.value));
  const showQuiz = choice => {
    body.querySelectorAll('.opt').forEach((b, i) => {
      b.classList.toggle('right', choice != null && i === s.quiz.answer);
      b.classList.toggle('wrong', choice != null && i === choice && i !== s.quiz.answer);
      b.setAttribute('aria-pressed', String(i === choice));
    });
    if (choice == null) return;
    const ok = choice === s.quiz.answer;
    $('#quizFb').innerHTML = `<strong>${ok ? '答对了！' : '再想想。正确答案已标出。'}</strong> ${esc(s.quiz.whyZh)}<span class="en" lang="en">${ok ? 'Correct. ' : 'Not quite; the answer is marked. '}${esc(s.quiz.whyEn)}</span>`;
    $('#quizFb').className = 'feedback ' + (ok ? 'ok' : 'no');
  };
  body.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => {
    const c = +b.dataset.i; store.put('quiz', id, c); showQuiz(c); renderList();
  }));
  showQuiz(answered ?? null);
  const i = ROUTE.indexOf(id);
  $('#prevStop').disabled = i === 0; $('#nextStop').disabled = i === ROUTE.length - 1;
  $('#walkHere').hidden = !scene || mode === 'onsite';
  $('#walkHere').textContent = mode === 'walk' ? '回到地图' : '在这里漫步';
  hide('#reflectPanel');
  panel.hidden = false; panel.classList.remove('hang'); void panel.offsetWidth; panel.classList.add('hang');
  body.scrollTop = 0;
  if (scene && mode !== 'onsite') { scene.select(id); if (fly) scene.focusStop(id); }
  $('#trail').classList.remove('open'); $('#trailHandle').setAttribute('aria-expanded', 'false');
  renderList();
  $('#stopTitle').focus({ preventScroll: true });
}
$('#stopTitle').tabIndex = -1;
function hide(sel) { $(sel).hidden = true; }
$('#stopClose').addEventListener('click', () => { hide('#stopPanel'); current = null; scene && scene.select(null); renderList(); });
$('#prevStop').addEventListener('click', () => { const i = ROUTE.indexOf(current); if (i > 0) openStop(ROUTE[i - 1], { fly: true }); });
$('#nextStop').addEventListener('click', () => { const i = ROUTE.indexOf(current); if (i < ROUTE.length - 1) openStop(ROUTE[i + 1], { fly: true }); });
$('#walkHere').addEventListener('click', () => {
  if (mode === 'walk') setMode('overview'); else { setMode('walk', current); hide('#stopPanel'); }
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (!$('#stopPanel').hidden) $('#stopClose').click(); else if (!$('#reflectPanel').hidden) $('#reflectClose').click();
});

// ── reflection ──
function exportText() {
  const st = store.get(), d = new Date();
  const lines = ['牛车水寻迹 · Chinatown Trails', `姓名／班级：${st.name || ''}`, `日期：${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, `完成：${store.done().length} / ${STOPS.length} 站`, '', '【各站“想一想”】'];
  order.forEach(s => { if ((st.think[s.id] || '').trim()) lines.push('', `${no(s.id)}. ${s.zh}`, `问：${s.think.zh}`, `答：${st.think[s.id].trim()}`); });
  lines.push('', '【总结反思】');
  REFLECTION.forEach((r, i) => lines.push('', `${i + 1}. ${r.zh}`, `答：${(st.reflect[i] || '').trim()}`));
  return lines.join('\n');
}
function openReflect() {
  const st = store.get(), done = store.done().length;
  const thinks = order.filter(s => (st.think[s.id] || '').trim());
  $('#reflectBody').innerHTML = `
    <p class="lead">你完成了 <strong>${done}</strong> 站，写了 <strong>${thinks.length}</strong> 个“想一想”。<span class="en" lang="en">You have completed ${done} stops and answered ${thinks.length} Think questions.</span></p>
    <label class="field">姓名／班级（可不填）<span class="en" lang="en">Name / class (optional)</span><input id="rName" value="${esc(st.name || '')}" autocomplete="off"></label>
    ${REFLECTION.map((r, i) => `<label class="field q">${i + 1}. ${esc(r.zh)}<span class="en" lang="en">${esc(r.en)}</span><textarea data-i="${i}" rows="4">${esc(st.reflect[i] || '')}</textarea></label>`).join('')}
    <div class="row">
      <button type="button" class="btn btn-primary" id="rCopy">复制全部<span class="gl" lang="en">Copy all</span></button>
      <button type="button" class="btn" id="rDownload">下载文本<span class="gl" lang="en">Download .txt</span></button>
    </div>
    <p class="hint">你的答案只保存在这台设备上，不会上传。请复制或下载，再交到老师指定的地方，例如 Google Classroom。<span class="en" lang="en">Your answers stay on this device. Copy or download them, then hand them in where your teacher asks, such as Google Classroom.</span></p>
    <details class="sources"><summary>各站“想一想”（${thinks.length}）</summary>
      ${thinks.length ? `<ol class="think-list">${thinks.map(s => `<li><strong>${esc(s.zh)}</strong><p>${esc(st.think[s.id])}</p></li>`).join('')}</ol>` : '<p class="hint">还没有写。打开任何一站，在“想一想”写下你的想法。</p>'}
    </details>
    <button type="button" class="btn btn-quiet" id="rClear">清除这台设备上的全部记录</button>`;
  const body = $('#reflectBody');
  body.querySelector('#rName').addEventListener('input', e => store.set('name', e.target.value));
  body.querySelectorAll('textarea').forEach(t => t.addEventListener('input', () => { const r = [...store.get().reflect]; r[+t.dataset.i] = t.value; store.set('reflect', r); }));
  body.querySelector('#rCopy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(exportText()); toast('已复制，可以贴到 Google Classroom 了。'); }
    catch { toast('复制不了，请用“下载文本”。'); }
  });
  body.querySelector('#rDownload').addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([exportText()], { type: 'text/plain;charset=utf-8' }));
    a.download = 'chinatown-trails-reflection.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  body.querySelector('#rClear').addEventListener('click', () => {
    if (confirm('确定清除这台设备上的全部答案和进度吗？清除后不能恢复。')) { store.clear(); setEN(false); openReflect(); renderList(); toast('已清除。'); }
  });
  hide('#stopPanel');
  $('#reflectPanel').hidden = false;
  $('#trail').classList.remove('open');
  $('#reflectTitle').focus({ preventScroll: true });
}
$('#reflectTitle').tabIndex = -1;
$('#reflectBtn').addEventListener('click', openReflect);
$('#reflectClose').addEventListener('click', () => hide('#reflectPanel'));

// ── about ──
$('#aboutBody').innerHTML = `
  <h2 id="aboutTitle">关于牛车水寻迹</h2>
  <p>这是一个让学生走进牛车水的学习路线：19个站，分成四个主题。每一站有故事、词语、“找一找”、小测验和“想一想”，最后写一份总结反思。</p>
  <p class="en" lang="en">A learning trail through Singapore's Chinatown: 19 stops in four themes. Each stop has a story, key words, things to look for, a quick check and a Think question, ending with a reflection.</p>
  <h3>三种模式</h3>
  <ul>
    <li><strong>俯瞰</strong>：拖动地图，点灯笼看每一站。</li>
    <li><strong>漫步</strong>：用第一人称在街上走。</li>
    <li><strong>实地</strong>：考察时用手机定位，走到附近会提醒你。</li>
  </ul>
  <h3>私隐</h3>
  <p>不用登入，也不收集任何个人资料。答案和进度只保存在你这台设备上；位置只在手机上计算，不会上传。</p>
  <p class="en" lang="en">No login and no personal data collected. Answers and progress stay on your device; location is worked out on the phone and never sent anywhere.</p>
  <h3>请注意</h3>
  <ul>
    <li>三维街道是示意图，不是按比例的地图；各站位置是大约的。<span class="en" lang="en">The 3D streets are schematic and stop positions are approximate.</span></li>
    <li>为尊重叶耀宗的版权，本应用不展示壁画图片。<span class="en" lang="en">To respect Yip Yew Chong's copyright, the app shows no pictures of his murals.</span></li>
    <li>资料来自新加坡国家文物局、国家图书馆管理局、市区重建局等。每一站下面都列出了来源。资料核对于2026年12月。<span class="en" lang="en">Facts come from the National Heritage Board, National Library Board, URA and others, listed under each stop, and were checked in December 2026.</span></li>
  </ul>
  <p class="maker"><svg aria-hidden="true"><use href="#i-ding"/></svg><span>元鼎 · arkdein</span><span class="sep">｜</span><span>语文 AI 实验室 <span lang="en">Languages AI Lab</span></span></p>
  <p class="credits" lang="en">3D rendering: three.js (MIT). Plaque type: Noto Serif SC (SIL OFL).</p>`;
$('#aboutBtn').addEventListener('click', () => $('#about').showModal());

// ── modes ──
const onsite = createOnsite({
  onOpen: id => openStop(id),
  toast
});
function setMode(m, focusId) {
  if (m !== 'onsite' && !scene) { toast('这台设备打不开三维地图。'); m = 'onsite'; }
  mode = m;
  document.body.dataset.mode = m;
  document.querySelectorAll('.modes [data-mode]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.mode === m)));
  const os = m === 'onsite';
  $('#onsite').hidden = !os;
  $('#mapTools').hidden = os || !scene;
  $('#walkHelp').hidden = m !== 'walk';
  $('#joystick').hidden = !(m === 'walk' && touch);
  $('#nearPrompt').hidden = true;
  if (scene) { scene.pause(os); if (!os) scene.setMode(m, focusId); }
  if (os) onsite.show(); else onsite.hide();
  if (!$('#stopPanel').hidden) $('#walkHere').textContent = m === 'walk' ? '回到地图' : '在这里漫步';
  if (m === 'walk') { $('#walkHelp').classList.remove('fade'); setTimeout(() => $('#walkHelp').classList.add('fade'), 5000); }
}
document.querySelectorAll('.modes [data-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));

// joystick (touch, walk mode)
(() => {
  const j = $('#joystick'), k = j.querySelector('.knob');
  let id = null, cx = 0, cy = 0;
  const R = 44;
  j.addEventListener('pointerdown', e => { id = e.pointerId; j.setPointerCapture(id); const r = j.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2; move(e); });
  j.addEventListener('pointermove', e => { if (e.pointerId === id) move(e); });
  const end = () => { id = null; k.style.transform = ''; scene && scene.setMoveInput(0, 0); };
  j.addEventListener('pointerup', end); j.addEventListener('pointercancel', end);
  function move(e) {
    let dx = e.clientX - cx, dy = e.clientY - cy; const m = Math.hypot(dx, dy);
    if (m > R) { dx *= R / m; dy *= R / m; }
    k.style.transform = `translate(${dx}px, ${dy}px)`;
    scene && scene.setMoveInput(dx / R, -dy / R);
  }
})();

$('#nearPrompt').addEventListener('click', () => { const id = $('#nearPrompt').dataset.id; if (id) openStop(id); });
$('#historyToggle').addEventListener('click', () => {
  const on = $('#historyToggle').getAttribute('aria-pressed') !== 'true';
  $('#historyToggle').setAttribute('aria-pressed', String(on));
  $('#historyNote').hidden = !on;
  scene && scene.setHistory(on); store.set('history', on);
});
$('#homeBtn').addEventListener('click', () => { scene && scene.home(); if (mode !== 'overview') setMode('overview'); });

// ── boot ──
renderFilters();
function webglOK() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } }
(async () => {
  if (webglOK()) {
    try {
      const { createScene } = await import('./scene.js');
      scene = createScene($('#world'), $('#labels'), {
        onPick: id => openStop(id),
        onNear: id => {
          const b = $('#nearPrompt');
          if (!id || mode !== 'walk') { b.hidden = true; return; }
          b.dataset.id = id; b.innerHTML = `查看第${no(id)}站：${esc(byId[id].zh)}`; b.hidden = false;
        }
      });
      if (store.get().history) $('#historyToggle').click();
    } catch (err) { console.error(err); scene = null; }
  }
  if (!scene) { $('#noWebgl').hidden = false; $('#mapTools').hidden = true; document.querySelector('[data-mode="walk"]').disabled = true; }
  renderList();
  setMode(scene ? 'overview' : 'onsite');
})();

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
