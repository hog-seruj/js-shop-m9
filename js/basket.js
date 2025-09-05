const PRODUCT_LS_KEY = 'basket';
const store = JSON.parse(localStorage.getItem(PRODUCT_LS_KEY)) || [];
const cartContainer = document.querySelector('.js-list');
const totalPrice = document.querySelector('.js-total-price');
const clearButton = document.querySelector('.js-clear');

let totalResult;

if (store.length) {
  clearButton.visible = true;
  const totalResult = store.reduce((acc, { qty, price }) => acc + (qty * price), 0).toFixed(2);

  totalPrice.textContent = `Order for the amount: ${totalResult} uah`;
  clearButton.hidden = false;
}

cartContainer.insertAdjacentHTML('beforeend', createBasketMarkup(store));

function createBasketMarkup(arr) {
  return arr.map(({ id, img, name, price, qty }) => `
    <li class="cart-item" data-cartId="${id}">
      <button class="cart-remove js-remove-cart">X</button>
      <img src="${img}" name="${name}" class="product-img"/>
      <h2>${name}</h2>
      <p>Quantity: ${qty}</p>
      <p>Total price: ${price * qty} грн</p>
    </li>
  `).join('');
};

clearButton.addEventListener('click', cleanBasketStore);

function cleanBasketStore() {
  localStorage.removeItem(PRODUCT_LS_KEY);
  window.location.href = '../shop.html';
}

cartContainer.addEventListener('click', removeCartItemHandler);

function removeCartItemHandler(e) {
  if (!e.target.classList.contains('js-remove-cart')) {
    return;
  }
  const currentCart = e.target.closest('.cart-item');
  const id = Number(currentCart.dataset.cartid);
  const updatedStore = store.filter(item => item.id !== id);
  localStorage.setItem(PRODUCT_LS_KEY, JSON.stringify(updatedStore));
  currentCart.remove();
  window.location.reload();
}
