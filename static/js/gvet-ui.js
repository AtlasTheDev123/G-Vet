window.toggleTheme = function () {
  document.body.classList.toggle('dark-mode');
  const themeIcon = document.getElementById('theme-icon');
  if (themeIcon) {
    themeIcon.classList.toggle('fa-moon');
    themeIcon.classList.toggle('fa-sun');
  }
  localStorage.setItem('gvet-theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
};

window.goBack = function () {
  if (window.history.length > 1) {
    window.history.back();
  } else {
    window.location.href = '/dashboard';
  }
};

window.logout = function () {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('gvet-theme');
  window.location.href = '/login';
};

window.applySavedTheme = function () {
  const saved = localStorage.getItem('gvet-theme');
  if (saved === 'dark') {
    document.body.classList.add('dark-mode');
    const themeIcon = document.getElementById('theme-icon');
    if (themeIcon) {
      themeIcon.classList.remove('fa-moon');
      themeIcon.classList.add('fa-sun');
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.applySavedTheme();
});
