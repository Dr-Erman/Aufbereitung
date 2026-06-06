const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const form = document.querySelector('.contact-form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  alert('Vielen Dank. Ihre Anfrage wurde vorbereitet.');
});

const slider = document.querySelector('#slider');
const compare = document.querySelector('.compare');
slider?.addEventListener('input', (e) => {
  const value = e.target.value;
  compare.style.gridTemplateColumns = `${value}fr ${100 - value}fr`;
});
