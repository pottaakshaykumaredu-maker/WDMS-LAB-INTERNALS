// Client-side helper for registration form UX
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('regForm');
  if (!form) return;
  form.addEventListener('reset', () => {
    const alert = document.querySelector('.alert-success');
    if (alert) alert.remove();
  });
});
