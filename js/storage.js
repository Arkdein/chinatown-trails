// Progress lives only in this browser (localStorage). Nothing is sent anywhere.
const KEY = 'chinatown-trails.v1';
const blank = () => ({ quiz: {}, look: {}, think: {}, reflect: [], arrived: {}, name: '', en: false, history: false });
let state;
try { state = { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { state = blank(); }
let timer = null;
function save() { clearTimeout(timer); timer = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full or blocked */ } }, 150); }
export const store = {
  get: () => state,
  set(path, value) { state[path] = value; save(); },
  put(group, id, value) { state[group] = { ...state[group], [id]: value }; save(); },
  done: () => Object.keys(state.quiz),
  clear() { state = blank(); try { localStorage.removeItem(KEY); } catch { /* ignore */ } }
};
