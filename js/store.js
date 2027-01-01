const KEY = 'routine.v1';
const clone = o => JSON.parse(JSON.stringify(o));
function load() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  return { settings: Object.assign(clone(DEFAULTS), saved.settings), days: saved.days || {} };
}
const state = load();
// Один раз добавить новую привычку тем, у кого список «День» уже сохранён.
if (!state.settings.addedMed) {
  const s = state.settings, name = 'Учёба по медицине';
  if (!s.day.some(x => x.name === name)) s.day = s.day.concat({ name, icon: 'book' });
  s.addedMed = true;
  save();
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); }
  catch (e) { alert('Браузер не даёт сохранить. Открой в обычном (не приватном) окне.'); }
}
// Отмечено в этот день (вместе с тем, что было до «Начать заново»).
function marked(d, kind, name) {
  return !!d && [d.done, d.kept].some(x => x && (x[kind] || []).includes(name));
}
// День заканчивается в 4 утра: вечер после полуночи остаётся тем же днём.
function dayKey() {
  const d = new Date(Date.now() - 4 * 3600e3);
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
}
function today() {
  const k = dayKey();
  state.days[k] = Object.assign({ water: 0, meals: {}, snacks: 0, done: { morning: [], evening: [] }, later: { morning: [], evening: [] } }, state.days[k]);
  const done = state.days[k].done;
  done.day = done.day || [];
  return state.days[k];
}
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
const $ = id => document.getElementById(id);
