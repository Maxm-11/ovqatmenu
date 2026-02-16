const orderForm = document.querySelector('.order-form');
orderForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  alert('Buyurtmangiz qabul qilindi! Operator tez orada siz bilan bog‘lanadi.');
  orderForm.reset();
});

const menuButton = document.querySelector('.hero-actions .primary-btn');
menuButton?.addEventListener('click', () => {
  document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
});

const orderButton = document.querySelector('.topbar .primary-btn');
orderButton?.addEventListener('click', () => {
  document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' });
});

const chips = document.querySelectorAll('.chip');
chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((item) => item.classList.remove('active'));
    chip.classList.add('active');
  });
});
