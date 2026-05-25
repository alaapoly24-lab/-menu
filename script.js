function selectSize(button, price) {
  const card = button.closest('.items');
  const priceEl = card.querySelector('.price');
  if (!priceEl.dataset.original) priceEl.dataset.original = priceEl.innerHTML;
  card.querySelectorAll('.size').forEach(btn => btn.classList.remove('active'));
  button.classList.add('active');
  priceEl.innerHTML = price;
}

function change(button, n) {
  const num = button.parentElement.querySelector('.num');
  num.textContent = Math.max(1, +num.textContent + n);
}

function addToCart(button) {
  const msg = document.querySelector('.addedtMsg');
  const spinner = document.querySelector('.loading');
  const card = button.closest('.items');
  const priceEl = card.querySelector('.price');

  spinner.style.display = 'block';

  setTimeout(() => {
    spinner.style.display = 'none';
    msg.style.opacity = '1';
    card.querySelector('.num').textContent = '1';
    card.querySelectorAll('.size').forEach(btn => btn.classList.remove('active'));
    priceEl.innerHTML = priceEl.dataset.original || priceEl.innerHTML;
  }, 1500);

  clearTimeout(msg._timer);
  msg._timer = setTimeout(() => msg.style.opacity = '0', 4000);
}