(function () {
  var KEY = 'iza-nina-theme';
  function apply(theme) {
    document.documentElement.dataset.theme = theme;
    document.querySelectorAll('[data-theme-choice]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.dataset.themeChoice === theme ? 'true' : 'false');
    });
  }
  apply(localStorage.getItem(KEY) || 'iza');
  document.querySelectorAll('[data-theme-choice]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      localStorage.setItem(KEY, btn.dataset.themeChoice);
      apply(btn.dataset.themeChoice);
    });
  });
})();
