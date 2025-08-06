import { Component } from '@angular/core';
import { CartService } from '../../../services/cart/cart.service';
import { Product } from '../../../model/user';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [NgFor],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent {
  products: Product[] = [
    { id: 1, name: 'Perfume A', price: 1200 },
    { id: 2, name: 'Perfume B', price: 1800 },
    { id: 3, name: 'Perfume C', price: 2200 }
  ];

  constructor(private cartService: CartService) {}

  addToCart(product: Product) {
    this.cartService.addToCart(product);
    console.log(product)
  }
}
