document.querySelector('.order-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  alert('Buyurtmangiz qabul qilindi! Operator tez orada siz bilan bog‘lanadi.');
});

const heroButton = document.querySelector('.hero-actions .primary-btn');
heroButton?.addEventListener('click', () => {
  document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
});
