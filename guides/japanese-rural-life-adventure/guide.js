(function () {
  'use strict';
  var KEY = 'poofcakes:jrla-cats';
  var boxes = Array.prototype.slice.call(document.querySelectorAll('input[data-key]'));
  var cats = Array.prototype.slice.call(document.querySelectorAll('tr.cat'));
  var hour = document.getElementById('hour');
  var hideDone = document.getElementById('hide-done');
  var season = document.getElementById('season');
  var ticked = {};

  try {
    ticked = JSON.parse(localStorage.getItem(KEY)) || {};
  } catch (e) {
    document.getElementById('storage-warn').hidden = false;
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(ticked));
    } catch (e) {
      document.getElementById('storage-warn').hidden = false;
    }
  }

  for (var h = 0; h < 24; h++) hour.add(new Option(h + ':00', h));

  function outAt(row, at) {
    return row.dataset.hours.split(' ').some(function (range) {
      var r = range.split('-').map(Number);
      return at >= r[0] && at < r[1];
    });
  }

  function update() {
    var done = 0;
    cats.forEach(function (row) {
      var complete = Array.prototype.every.call(row.querySelectorAll('input[data-key]'), function (b) { return b.checked; });
      row.classList.toggle('done', complete);
      if (complete) done++;
      row.hidden = (hideDone.checked && complete) || (hour.value !== '' && !outAt(row, Number(hour.value)));
    });
    document.getElementById('done-count').textContent = done;

    document.querySelectorAll('.area').forEach(function (area) {
      var none = !area.querySelector('tr.cat:not([hidden])');
      area.querySelector('.empty').hidden = !none;
      area.querySelector('table').hidden = none;
    });

    var given = {};
    boxes.forEach(function (b) {
      if (b.checked) given[b.dataset.item] = (given[b.dataset.item] || 0) + 1;
    });
    var toysLeft = 0;
    document.querySelectorAll('.list tr[data-item]').forEach(function (row) {
      var item = row.dataset.item;
      var left = document.querySelectorAll('input[data-item="' + item + '"]').length - (given[item] || 0);
      row.querySelector('.left').textContent = left;
      row.classList.toggle('got', left === 0);
      var coins = row.querySelector('.coins');
      if (coins) {
        coins.textContent = (left * 100).toLocaleString('en-US');
        toysLeft += left;
      }
      // Cooked foods have no listed season, so they stay visible in every season.
      var seasons = row.dataset.seasons;
      row.hidden = !!(season.value && seasons && seasons.split(' ').indexOf(season.value) === -1);
    });
    document.getElementById('toys-left').textContent = toysLeft;
    document.getElementById('coins-left').textContent = (toysLeft * 100).toLocaleString('en-US');
  }

  boxes.forEach(function (b) {
    b.checked = !!ticked[b.dataset.key];
    b.addEventListener('change', function () {
      if (b.checked) ticked[b.dataset.key] = 1;
      else delete ticked[b.dataset.key];
      save();
      update();
    });
  });
  [hour, hideDone, season].forEach(function (c) { c.addEventListener('change', update); });
  document.getElementById('reset').addEventListener('click', function () {
    if (!window.confirm('Clear every tick on this page?')) return;
    ticked = {};
    boxes.forEach(function (b) { b.checked = false; });
    save();
    update();
  });
  update();
})();
