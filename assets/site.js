// Category filters on the Journal and Portfolio pages
document.querySelectorAll('.filters').forEach(function (bar) {
  var grid = bar.nextElementSibling;
  bar.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    bar.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    grid.classList.toggle('filtered', !!b.dataset.f);
    grid.querySelectorAll('.card').forEach(function (c) { c.hidden = !!b.dataset.f && c.dataset.group !== b.dataset.f; });
  });
});
