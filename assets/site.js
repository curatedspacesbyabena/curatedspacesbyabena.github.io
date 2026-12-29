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
// Work with us form: until a form link is added in Settings, open an email with the answers filled in
document.querySelectorAll('form[data-email]').forEach(function (f) {
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var lines = [];
    f.querySelectorAll('[name]').forEach(function (x) {
      if (x.value.trim()) lines.push(x.closest('label').firstChild.textContent.trim() + '\n' + x.value.trim());
    });
    location.href = 'mailto:' + f.dataset.email + '?subject=' + encodeURIComponent('Design inquiry from ' + f.elements.name.value.trim()) + '&body=' + encodeURIComponent(lines.join('\n\n'));
    f.querySelector('.w-note').textContent = 'Your email app should be open now. Press send there to reach me. If nothing opened, write to ' + f.dataset.email + '.';
  });
});
