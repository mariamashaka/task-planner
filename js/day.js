// День: дела без порядка и таймера, просто отметить. Список меняется в настройках.
function draw() {
  const list = state.settings.day, done = today().done.day;
  const n = list.filter(s => done.includes(s.name)).length;
  $('view').innerHTML = `<p class="note">Сделано ${n} из ${list.length}</p>` + list.map((s, i) => {
    const on = done.includes(s.name);
    return `<button class="block ${on ? 'orange' : ''}" data-i="${i}" aria-pressed="${on}">${icon(s.icon, 56)}<b>${esc(s.name)}</b><span class="mark">${on ? '✓' : ''}</span></button>`;
  }).join('');
  $('view').querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
    const name = list[b.dataset.i].name, at = done.indexOf(name);
    at < 0 ? done.push(name) : done.splice(at, 1); save(); draw();
  });
}
draw();
