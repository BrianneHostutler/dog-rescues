(function () {
  var form = document.getElementById('search');
  var input = document.getElementById('q');
  var select = document.getElementById('county');
  var clear = document.getElementById('clear');
  var status = document.getElementById('status');
  var listings = document.getElementById('listings');
  var counties = Array.prototype.slice.call(document.querySelectorAll('.county'));

  // Ignore case and punctuation, so "st huberts" finds "St. Hubert's".
  function clean(text) {
    return text.toLowerCase().replace(/['’.]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  }

  function filter() {
    var words = clean(input.value).split(' ').filter(Boolean);
    var picked = select.value ? select.value + ' County' : '';
    var found = 0;
    var sections = 0;
    counties.forEach(function (county) {
      var title = county.querySelector('h3').textContent;
      var inCounty = !picked || title === picked;
      var shown = 0;
      county.querySelectorAll('li').forEach(function (item) {
        var text = clean(title) + ' ' + clean(item.textContent);
        var match = inCounty && words.every(function (word) { return text.indexOf(word) !== -1; });
        item.hidden = !match;
        if (match) shown++;
      });
      county.hidden = shown === 0;
      if (shown) sections++;
      found += shown;
    });

    var filtering = words.length > 0 || picked !== '';
    listings.classList.toggle('few', filtering && sections < 2);
    clear.hidden = !filtering;
    status.textContent = !filtering ? '' : found === 0
      ? 'No listings found. Try a nearby town or another county.'
      : found + (found === 1 ? ' listing found.' : ' listings found.');
  }

  input.addEventListener('input', filter);
  select.addEventListener('change', filter);
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    input.blur();
  });
  clear.addEventListener('click', function () {
    input.value = '';
    select.value = '';
    filter();
    input.focus();
  });

  form.hidden = false;
  filter();
})();
