const { createCart, addToCart, removeFromCart, getTotal } = require('../src/cart');

describe('cart', () => {
  test("kitob qo'shadi va jamini hisoblaydi", () => {
    const cart = createCart();
    addToCart(cart, 1, 2);
    addToCart(cart, 4);
    expect(getTotal(cart)).toBe(120000);
  });

  test("bir xil kitob qayta qo'shilsa miqdor oshadi", () => {
    const cart = createCart();
    addToCart(cart, 2);
    addToCart(cart, 2, 2);
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].qty).toBe(3);
  });

  test("chegirmani qo'llaydi", () => {
    const cart = addToCart(createCart(), 1, 2);
    expect(getTotal(cart, 10)).toBe(81000);
  });

  test("o'chiradi", () => {
    const cart = addToCart(createCart(), 1);
    removeFromCart(cart, 1);
    expect(getTotal(cart)).toBe(0);
  });

  test('xatolar', () => {
    const cart = createCart();
    expect(() => addToCart(cart, 999)).toThrow('Kitob topilmadi');
    expect(() => addToCart(cart, 3)).toThrow('Omborda yetarli emas');
    expect(() => addToCart(cart, 1, 0)).toThrow();
    expect(() => getTotal(cart, 150)).toThrow();
  });
});
