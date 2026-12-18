const { getAllBooks, searchBooks } = require('./books');
const { createCart, addToCart, removeFromCart, getTotal } = require('./cart');

const cart = createCart();
const fmt = (n) => n.toLocaleString('ru-RU') + " so'm";

const listEl = document.getElementById('books');
const cartEl = document.getElementById('cart');
const totalEl = document.getElementById('total');
const msgEl = document.getElementById('msg');
const searchEl = document.getElementById('search');

function renderBooks(books) {
  listEl.innerHTML = '';
  for (const b of books) {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h3>${b.title}</h3>
      <p class="author">${b.author}</p>
      <p class="price">${fmt(b.price)}</p>
      <p class="stock">${b.stock > 0 ? 'Omborda: ' + b.stock : 'Tugagan'}</p>`;
    const btn = document.createElement('button');
    btn.textContent = "Savatchaga qo'shish";
    btn.disabled = b.stock === 0;
    btn.onclick = () => {
      try {
        addToCart(cart, b.id);
        msgEl.textContent = '';
      } catch (e) {
        msgEl.textContent = e.message;
      }
      renderCart();
    };
    card.appendChild(btn);
    listEl.appendChild(card);
  }
}

function renderCart() {
  const all = getAllBooks();
  cartEl.innerHTML = '';
  if (cart.items.length === 0) cartEl.innerHTML = "<li>Savatcha bo'sh</li>";
  for (const i of cart.items) {
    const book = all.find((b) => b.id === i.bookId);
    const li = document.createElement('li');
    li.textContent = `${book.title} × ${i.qty} = ${fmt(i.price * i.qty)} `;
    const rm = document.createElement('button');
    rm.textContent = '✕';
    rm.className = 'rm';
    rm.onclick = () => {
      removeFromCart(cart, i.bookId);
      renderCart();
    };
    li.appendChild(rm);
    cartEl.appendChild(li);
  }
  totalEl.textContent = fmt(getTotal(cart));
}

searchEl.addEventListener('input', () => renderBooks(searchBooks(searchEl.value)));
renderBooks(getAllBooks());
renderCart();
