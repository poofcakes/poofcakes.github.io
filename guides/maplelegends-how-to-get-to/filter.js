(function () {
  var q = document.getElementById('loc-q'), cat = document.getElementById('loc-cat');
  var items = [].slice.call(document.querySelectorAll('details.loc'));
  var groups = [].slice.call(document.querySelectorAll('.loc-group'));
  var empty = document.querySelector('.loc-empty');
  function apply() {
    var term = q.value.trim().toLowerCase(), c = cat.value, shown = 0;
    items.forEach(function (d) {
      var g = d.closest('.loc-group');
      var ok = (!c || g.id === c) && (!term || d.dataset.name.indexOf(term) !== -1);
      d.hidden = !ok; if (ok) shown++;
    });
    groups.forEach(function (g) { g.hidden = !g.querySelector('details.loc:not([hidden])'); });
    empty.hidden = shown !== 0;
    if (term && shown === 1) items.forEach(function (d) { if (!d.hidden) d.open = true; });
  }
  q.addEventListener('input', apply); cat.addEventListener('change', apply);
  document.getElementById('loc-open').addEventListener('click', function () { items.forEach(function (d) { if (!d.hidden) d.open = true; }); });
  document.getElementById('loc-close').addEventListener('click', function () { items.forEach(function (d) { d.open = false; }); });
  if (location.hash) { var t = document.querySelector(location.hash); if (t && t.tagName === 'DETAILS') t.open = true; }
})();
