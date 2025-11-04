// Elements
const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');

// Helper: format number to 2 decimals
function fmt(n) {
  return Number(n).toFixed(2);
}

// Validate inputs and return an object or null
function getValidatedProduct() {
  const name = productNameInput.value.trim();
  const priceRaw = productPriceInput.value;
  const price = parseFloat(priceRaw);

  if (!name) {
    alert('Please enter a product name.');
    return null;
  }
  if (isNaN(price) || price <= 0) {
    alert('Please enter a valid product price greater than 0.');
    return null;
  }

  return { name, price };
}

// Recalculate total price from all cart items (more reliable than incremental adds)
function recalculateTotal() {
  let total = 0;
  const items = cart.querySelectorAll('li.cart-item');
  items.forEach(item => {
    const unit = parseFloat(item.dataset.price); // unit price
    const qtyInput = item.querySelector('input.qty');
    const qty = parseInt(qtyInput.value, 10) || 0;
    total += unit * qty;
  });
  totalPriceSpan.textContent = fmt(total);
}

// Create a cart item node and append it
function createCartItem(product) {
  // product = { name, price }
  const li = document.createElement('li');
  li.className = 'cart-item';
  li.dataset.price = product.price; // unit price

  // left side: name and unit price
  const left = document.createElement('div');
  left.className = 'left';

  const nameSpan = document.createElement('span');
  nameSpan.textContent = product.name;

  const unitSpan = document.createElement('span');
  unitSpan.textContent = `($${fmt(product.price)} each)`;
  unitSpan.style.opacity = '0.8';

  left.appendChild(nameSpan);
  left.appendChild(unitSpan);

  // quantity input
  const qtyInput = document.createElement('input');
  qtyInput.type = 'number';
  qtyInput.className = 'qty';
  qtyInput.value = 1;
  qtyInput.min = 0;
  qtyInput.step = 1;
  qtyInput.title = 'Change quantity';

  // line item total
  const itemTotal = document.createElement('span');
  itemTotal.className = 'item-price';
  itemTotal.textContent = `$${fmt(product.price * 1)}`;

  // remove button
  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.textContent = 'Remove';

  // events
  qtyInput.addEventListener('input', () => {
    // clamp negative values to 0
    if (qtyInput.value === '' || parseInt(qtyInput.value, 10) < 0) {
      qtyInput.value = 0;
    }
    const qty = parseInt(qtyInput.value, 10) || 0;
    itemTotal.textContent = `$${fmt(qty * product.price)}`;
    recalculateTotal();
  });

  removeBtn.addEventListener('click', () => {
    li.remove();
    recalculateTotal();
  });

  // assemble li
  li.appendChild(left);
  li.appendChild(qtyInput);
  li.appendChild(itemTotal);
  li.appendChild(removeBtn);

  return li;
}

// Add product button handler
addProductButton.addEventListener('click', (e) => {
  e.preventDefault();
  const product = getValidatedProduct();
  if (!product) return;

  // create and append
  const itemNode = createCartItem(product);
  cart.appendChild(itemNode);

  // clear inputs and focus
  productNameInput.value = '';
  productPriceInput.value = '';
  productNameInput.focus();

  // recalc total
  recalculateTotal();
});

// Allow enter key on price or name to add product
productPriceInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addProductButton.click();
});
productNameInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    // move focus to price if name entered
    if (productNameInput.value.trim() && productPriceInput.value.trim() === '') {
      productPriceInput.focus();
      return;
    }
    addProductButton.click();
  }
});
