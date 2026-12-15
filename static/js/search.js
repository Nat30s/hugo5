(function () {
  var btn = document.getElementById('sb'), box = document.getElementById('sr'),
      inp = document.getElementById('sq'), out = document.getElementById('sres');
  if (!btn || !box) return;
  var idx = null, loading = null, hits = [], act = -1;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function re(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function load() {
    if (idx) return Promise.resolve(idx);
    if (!loading) loading = fetch(box.dataset.index).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { idx = d; return d; }).catch(function () { loading = null; return []; });
    return loading;
  }
  function mark(text, terms) {
    var rx = new RegExp('(' + terms.map(re).join('|') + ')', 'gi');
    return String(text).split(rx).map(function (p, i) { return i % 2 ? '<mark>' + esc(p) + '</mark>' : esc(p); }).join('');
  }
  function snippet(d, terms) {
    var c = d.content || '', lc = c.toLowerCase(), pos = -1;
    for (var i = 0; i < terms.length && pos < 0; i++) pos = lc.indexOf(terms[i]);
    if (pos < 0) return d.description || '';
    var s = Math.max(0, pos - 50), e = Math.min(c.length, pos + 110);
    return (s ? '…' : '') + c.slice(s, e).replace(/\s+/g, ' ') + (e < c.length ? '…' : '');
  }
  function search(q) {
    var terms = q.toLowerCase().split(/\s+/).filter(Boolean), res = [];
    (idx || []).forEach(function (d) {
      var f = {
        t: (d.title || '').toLowerCase(),
        g: ((d.tags || []).join(' ') + ' ' + (d.category || '')).toLowerCase(),
        d: (d.description || '').toLowerCase(),
        c: (d.content || '').toLowerCase()
      }, score = 0, ok = true;
      terms.forEach(function (t) {
        var s = 0;
        if (f.t.indexOf(t) > -1) s += 10;
        if (f.g.indexOf(t) > -1) s += 6;
        if (f.d.indexOf(t) > -1) s += 4;
        if (f.c.indexOf(t) > -1) s += 1;
        if (!s) ok = false; score += s;
      });
      if (ok) res.push({ d: d, s: score });
    });
    return res.sort(function (a, b) { return b.s - a.s; }).slice(0, 10);
  }
  function render() {
    var q = inp.value.trim(); act = -1;
    if (idx === null) { out.innerHTML = '<p class="sr-note">Search index not found. See the theme README (Required config).</p>'; hits = []; return; }
    if (!q) { out.innerHTML = '<p class="sr-note">Type to search posts.</p>'; hits = []; return; }
    var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    hits = search(q);
    out.innerHTML = hits.length ? hits.map(function (h) {
      var d = h.d;
      return '<a class="sr-item" href="' + esc(d.url) + '"><span class="sr-t">' + mark(d.title, terms) + '</span>' +
        '<span class="sr-m">' + esc(d.date) + (d.category ? ' · ' + esc(d.category) : '') + '</span>' +
        '<span class="sr-s">' + mark(snippet(d, terms), terms) + '</span></a>';
    }).join('') : '<p class="sr-note">No results for “' + esc(q) + '”.</p>';
  }
  function open() { box.hidden = false; document.body.style.overflow = 'hidden'; inp.focus(); inp.select(); load().then(render); }
  function close() { inp.blur(); box.hidden = true; document.body.style.overflow = ''; }
  function move(n) {
    var items = out.querySelectorAll('.sr-item'); if (!items.length) return;
    act = (act + n + items.length) % items.length;
    items.forEach(function (el, i) { el.classList.toggle('on', i === act); });
    items[act].scrollIntoView({ block: 'nearest' });
  }

  btn.addEventListener('click', open);
  box.addEventListener('click', function (e) { if (e.target === box || e.target.closest('.sr-item')) close(); });
  inp.addEventListener('input', function () { load().then(render); });
  inp.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Enter') {
      var items = out.querySelectorAll('.sr-item'), t = items[act < 0 ? 0 : act];
      if (t) window.location.href = t.getAttribute('href');
    }
  });
  document.addEventListener('keydown', function (e) {
    var typing = /^(input|textarea)$/i.test((document.activeElement || {}).tagName || '');
    if (e.key === 'Escape' && !box.hidden) close();
    else if (((e.key === '/' && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) && box.hidden) { e.preventDefault(); open(); }
  });
})();
