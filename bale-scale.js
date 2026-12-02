// Bale Scale — shared data and helpers for dashboard.html and calibrate.html.
// Values in [ ] and — are placeholders until the pages are wired to the scale system.
const BS = (() => {
  // Branch list and number of scales per branch, as given in the design.
  // calibrate: true = branch is in the Calibrate pilot.
  const branches = [
    { id: 'LT', scales: 4, calibrate: true },
    { id: 'SAY', scales: 2 },
    { id: 'PAT', scales: 1 },
    { id: 'KJR', scales: 2 },
    { id: '[สาขาที่ 5]', scales: 0 }
  ];
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const scope = (sel) => (sel === 'all' ? 'ทุกสาขา' : sel);
  const shown = (sel) => (sel === 'all' ? branches : branches.filter((b) => b.id === sel));

  // Pill tabs: ทุกสาขา + one per branch. onPick(id) is called on click.
  function renderTabs(el, sel, onPick) {
    const tabs = [{ id: 'all', label: 'ทุกสาขา' }].concat(branches.map((b) => ({ id: b.id, label: b.id })));
    el.innerHTML = tabs.map((t) => `<button type="button" role="tab" aria-selected="${t.id === sel}" data-id="${esc(t.id)}">${esc(t.label)}</button>`).join('');
    el.onclick = (e) => { const b = e.target.closest('button[data-id]'); if (b) onPick(b.dataset.id); };
  }

  return { branches, $, esc, scope, shown, renderTabs };
})();
