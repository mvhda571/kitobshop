// KitobShop savatchasi
const { findBookById } = require('./books');
const unusedDiscount = 5;

function createCart() {
  return { items: [] };
}

function addToCart(cart, bookId, qty = 1) {
  if (!Number.isInteger(qty) || qty <= 0) {
    throw new Error("Miqdor musbat butun son bo'lishi kerak");
  }
  const book = findBookById(bookId);
  if (!book) throw new Error('Kitob topilmadi');

  const existing = cart.items.find((i) => i.bookId === bookId);
  const newQty = (existing ? existing.qty : 0) + qty;
  if (newQty > book.stock) throw new Error('Omborda yetarli emas');

  if (existing) existing.qty = newQty;
  else cart.items.push({ bookId, qty, price: book.price });
  return cart;
}

function removeFromCart(cart, bookId) {
  cart.items = cart.items.filter((i) => i.bookId !== bookId);
  return cart;
}

function getTotal(cart, discountPercent = 0) {
  if (discountPercent < 0 || discountPercent > 100) {
    throw new Error("Chegirma 0 va 100 orasida bo'lishi kerak");
  }
  const sum = cart.items.reduce((acc, i) => acc + i.price * i.qty, 0);
  return Math.round(sum * (1 - discountPercent / 100));
}

module.exports = { createCart, addToCart, removeFromCart, getTotal };
