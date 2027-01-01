// Один шаг на экране. Общий для утра и вечера.
let timerId;
function runSteps(kind, steps, onFinish) {
  clearInterval(timerId);
  const day = today(), done = day.done[kind], later = day.later[kind];
  const left = steps.filter(s => !done.includes(s.name));
  left.sort((a, b) => later.indexOf(a.name) - later.indexOf(b.name));
  if (!left.length) return onFinish();
  const s = left[0], total = steps.length;
  $('view').innerHTML = `<p class="note">${total - left.length + 1} из ${total}</p>
    <div class="step">${icon(s.icon, 144)}<b>${esc(s.name)}</b><div class="timer" id="timer"></div></div>
    <button class="block orange center" id="done"><b>Готово</b></button>
    ${left.length > 1 ? '<button class="block soft center" id="later">Потом</button>' : ''}`;
  const end = Date.now() + s.min * 60e3;
  const tick = () => {
    const sec = Math.round((end - Date.now()) / 1000), a = Math.abs(sec);
    $('timer').textContent = `${sec < 0 ? '+' : ''}${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`;
    $('timer').className = 'timer' + (sec < 0 ? ' over' : '');
  };
  tick(); timerId = setInterval(tick, 500);
  $('done').onclick = () => { done.push(s.name); save(); runSteps(kind, steps, onFinish); };
  if ($('later')) $('later').onclick = () => {
    day.later[kind] = later.filter(n => n !== s.name).concat(s.name); save(); runSteps(kind, steps, onFinish);
  };
}
function resetRun(kind) {
  const d = today();
  d.kept = d.kept || {};
  d.kept[kind] = [...new Set([...(d.kept[kind] || []), ...d.done[kind]])];
  d.done[kind] = []; d.later[kind] = []; save();
}
