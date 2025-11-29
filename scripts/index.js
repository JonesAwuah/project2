// scripts.js
document.addEventListener('DOMContentLoaded', ()=> {
  const form = document.getElementById('reqForm');
  const KEY = 'ajconsult_requests';

  // If page has request form
  if (form) {
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const data = {
        name: document.getElementById('name').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        service: document.getElementById('selectedService').value,
        message: document.getElementById('msg').value.trim(),
        date: new Date().toISOString()
      };
      const arr = JSON.parse(localStorage.getItem(KEY) || '[]');
      arr.unshift(data);
      localStorage.setItem(KEY, JSON.stringify(arr));
      alert('Request submitted. We will contact you shortly.');
      form.reset();
    });
  }

  // footer year
  const yearEls = document.querySelectorAll('[id^="year"]');
  if (yearEls) yearEls.forEach(el => el.textContent = new Date().getFullYear());
});
