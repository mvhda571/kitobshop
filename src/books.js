// KitobShop katalogi
const books = [
  { id: 1, title: "O'tkan kunlar", author: 'Abdulla Qodiriy', price: 45000, stock: 10 },
  { id: 2, title: 'Mehrobdan chayon', author: 'Abdulla Qodiriy', price: 40000, stock: 5 },
  { id: 3, title: 'Kecha va kunduz', author: "Abdulhamid Cho'lpon", price: 38000, stock: 0 },
  { id: 4, title: 'Sariq devni minib', author: 'Xudoyberdi Toxtaboyev', price: 30000, stock: 7 },
];

function getAllBooks() {
  return books.map((b) => ({ ...b }));
}

function findBookById(id) {
  return books.find((b) => b.id === id) || null;
}

function searchBooks(query) {
  const q = String(query).toLowerCase().trim();
  if (!q) return getAllBooks();
  return books.filter(
    (b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q),
  );
}

module.exports = { getAllBooks, findBookById, searchBooks };
