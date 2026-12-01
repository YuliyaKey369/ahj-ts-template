import Buyable from '../domain/Buyable';

export default class Cart {
  private _items: Buyable[] = [];

  add(item: Buyable): void {
    this._items.push(item);
  }

  get items(): Buyable[] {
    return [...this._items];
  }

  // 1. Сумма без скидки
  getTotalPrice(): number {
    return this._items.reduce((sum, item) => sum + item.price, 0);
  }

  // 2. Сумма со скидкой (discount от 0 до 1)
  getTotalPriceWithDiscount(discount: number): number {
    return this.getTotalPrice() * (1 - discount);
  }

  // 3. Удаление по id
  removeById(id: number): void {
    this._items = this._items.filter((item) => item.id !== id);
  }
}