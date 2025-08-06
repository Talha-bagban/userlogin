import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../../model/user';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  constructor() { }

  private cartItems = new BehaviorSubject<Product[]>([]);
  cart$ = this.cartItems.asObservable();

  addToCart(product: Product) {
    const current = this.cartItems.value;
    this.cartItems.next([...current, product]);
  }

  removeFromCart(productId: number) {
    const updated = this.cartItems.value.filter(p => p.id !== productId);
    this.cartItems.next(updated);
  }

  clearCart() {
    this.cartItems.next([]);
  }
  getTotal() {
    return this.cartItems.value.reduce((acc, p) => acc + p.price, 0);
  }

}
