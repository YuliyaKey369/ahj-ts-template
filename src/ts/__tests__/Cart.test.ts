import Cart from '../service/Cart';
import Movie from '../domain/Movie';

const makeMovie = (id: number, price: number) => 
  new Movie(id, 'Фильм', price, 2020, 'RU', '-', 'драма', '90 мин.');

describe('Cart', () => {
  let cart: Cart;

  beforeEach(() => {
    cart = new Cart();
  });

  it('должен добавлять товары и возвращать их', () => {
    const movie = makeMovie(1, 100);
    cart.add(movie);
    expect(cart.items).toEqual([movie]);
  });

  it('должен считать сумму без скидки', () => {
    cart.add(makeMovie(1, 100));
    cart.add(makeMovie(2, 200));
    expect(cart.getTotalPrice()).toBe(300);
  });

  it('должен считать сумму со скидкой', () => {
    cart.add(makeMovie(1, 100));
    cart.add(makeMovie(2, 100));
    expect(cart.getTotalPriceWithDiscount(0.1)).toBe(180);
  });

  it('должен удалять товар по id', () => {
    cart.add(makeMovie(1, 100));
    cart.add(makeMovie(2, 200));
    cart.removeById(1);
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].id).toBe(2);
  });

  it('ничего не делает, если id не найден', () => {
    cart.add(makeMovie(1, 100));
    cart.removeById(999);
    expect(cart.items).toHaveLength(1);
  });
});