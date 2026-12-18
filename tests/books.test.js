const { getAllBooks, findBookById, searchBooks } = require('../src/books');

describe('books', () => {
  test('katalogda 4 ta kitob bor', () => {
    expect(getAllBooks()).toHaveLength(4);
  });

  test("id bo'yicha topadi", () => {
    expect(findBookById(1).title).toBe("O'tkan kunlar");
    expect(findBookById(999)).toBeNull();
  });

  test("muallif bo'yicha qidiradi", () => {
    expect(searchBooks('qodiriy')).toHaveLength(2);
  });

  test("bo'sh qidiruv hammasini qaytaradi", () => {
    expect(searchBooks('  ')).toHaveLength(4);
  });
});
