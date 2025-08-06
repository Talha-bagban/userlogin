import { Component } from '@angular/core';
import { CartService } from '../../services/cart/cart.service';
import { Product } from '../../model/user';
import { NgFor, NgIf } from '@angular/common';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [NgFor,NgIf, AsyncPipe],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {
  cart$!: Observable<Product[]>;

  constructor(private cartService: CartService) {}
  ngOnInit(): void {
    this.cart$ = this.cartService.cart$;
  }
  remove(id: number) {
    this.cartService.removeFromCart(id);
  }

  getTotal(): number {
    return this.cartService.getTotal();
  }

  clear() {
    this.cartService.clearCart();
  }
}
