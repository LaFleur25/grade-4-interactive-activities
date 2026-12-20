(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  let selectedUnit = 4;
  const chevron = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7 4 6 6-6 6"/></svg>';
  const lock = '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="4" y="8" width="12" height="9" rx="2"/><path d="M6 8V6a4 4 0 0 1 8 0v2m-4 4v2"/></svg>';
  for (let unit = 1; unit <= 9; unit++) {
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'unit-button'; button.dataset.unit = unit;
    if (unit <= 4) {
      button.innerHTML = '<span>Unit ' + unit + '</span>' + (unit === 4 ? '<span class="badge">NEW</span>' : '') + chevron;
      button.addEventListener('click', () => { location.hash = 'units/unit-' + unit; });
    } else {
      button.disabled = true;
      button.innerHTML = lock + '<span>Unit ' + unit + '<small>Coming soon</small></span>';
    }
    $('unit-list').append(button);
  }
  const topics = $('grammar-topics');
  $('grammar-link').addEventListener('click', event => {
    if (selectedUnit !== 4 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    topics.showModal();
  });
  topics.querySelector('a').addEventListener('click', () => topics.close());
  topics.addEventListener('click', event => {
    if (event.target !== topics) return;
    const r = topics.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) topics.close();
  });
  function render() {
    if (topics.open) topics.close();
    const pts = location.hash === '#pts';
    const match = location.hash.match(/^#units\/unit-([1234])$/);
    if (match) selectedUnit = Number(match[1]);
    $('units-panel').hidden = pts; $('pts-panel').hidden = !pts;
    for (const [id, current] of [['units-tab', !pts], ['pts-tab', pts]]) {
      $(id).classList.toggle('is-current', current);
      if (current) $(id).setAttribute('aria-current', 'page');
      else $(id).removeAttribute('aria-current');
    }
    $('units-tab').href = '#units/unit-' + selectedUnit;
    $('unit-heading').textContent = 'Unit ' + selectedUnit;
    document.querySelectorAll('.unit-button:not(:disabled)').forEach(button => {
      const selected = Number(button.dataset.unit) === selectedUnit;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    $('vocabulary-link').href = 'unit-' + selectedUnit + '/vocabulary/index.html';
    const grammar = $('grammar-link'), available = selectedUnit <= 4;
    if (selectedUnit === 4) grammar.setAttribute('aria-haspopup', 'dialog');
    else grammar.removeAttribute('aria-haspopup');
    grammar.classList.toggle('is-unavailable', !available);
    if (available) {
      grammar.href = 'unit-' + selectedUnit + '/grammar/index.html';
      grammar.removeAttribute('aria-disabled'); grammar.removeAttribute('tabindex');
    } else {
      grammar.removeAttribute('href'); grammar.setAttribute('aria-disabled', 'true'); grammar.tabIndex = -1;
    }
    grammar.querySelector('.open-button').innerHTML = available ? 'Open Grammar Lab <span aria-hidden="true">→</span>' : '🔒 Coming soon';
    grammar.querySelector('p').textContent = available ? 'Build sentences with confidence.' : 'New grammar activities are on their way.';
    $('vocabulary-new').hidden = selectedUnit !== 4;
    $('grammar-new').hidden = selectedUnit !== 4;
    const dates = {
      1: { vocabulary: ['2026-10-25', 'Oct 25, 2026'], grammar: ['2026-10-25', 'Oct 25, 2026'] },
      2: { vocabulary: ['2026-11-03', 'Nov 3, 2026'], grammar: ['2026-11-05', 'Nov 5, 2026'] },
      3: { vocabulary: ['2026-12-13', 'Dec 13, 2026'], grammar: ['2026-12-01', 'Dec 1, 2026'] },
      4: { vocabulary: ['2026-12-19', 'Dec 19, 2026'], grammar: ['2026-12-20', 'Dec 20, 2026'] }
    };
    for (const lab of ['vocabulary', 'grammar']) {
      const label = $(lab + '-updated'), date = dates[selectedUnit][lab];
      label.hidden = !date;
      if (date) { const time = label.querySelector('time'); time.dateTime = date[0]; time.textContent = date[1]; }
    }
    document.title = (pts ? 'PTS Zone' : 'Unit ' + selectedUnit) + ' · Grade 4 Activity Labs';
  }
  window.addEventListener('hashchange', render);
  render();
})();
