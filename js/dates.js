// Даты и списки дел для статистики и прошлых дней.
const parseKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const keyOf = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
const shiftKey = (k, n) => { const d = parseKey(k); d.setDate(d.getDate() + n); return keyOf(d); };
const monday = k => shiftKey(k, -((parseKey(k).getDay() + 6) % 7));
const week = start => [0, 1, 2, 3, 4, 5, 6].map(i => shiftKey(start, i));
const short = k => parseKey(k).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
const WD = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];
const GROUPS = [['morning', 'Утро'], ['day', 'День'], ['evening', 'Вечер']];
const habits = () => GROUPS.flatMap(([kind]) => state.settings[kind].map(s => ({ kind, name: s.name })));
const eatenIn = d => d ? Object.values(d.meals || {}).filter(Boolean).length : 0;
const hasData = d => !!d && (d.water > 0 || eatenIn(d) > 0 || d.snacks > 0 ||
  [d.done, d.kept].some(x => x && Object.values(x).some(a => a.length)));
// первый день, когда что-то отмечено: дни до него не считаются пропусками
const firstKey = () => Object.keys(state.days).filter(k => hasData(state.days[k])).sort()[0] || dayKey();
