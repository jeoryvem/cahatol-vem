import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class Products {

  cartCount = 0;
  totalPrice = 0;
  selectedCategory = 'All';

  products = [
    {
      name: 'Phone Case',
      price: 12.99,
      category: 'Accessories',
      available: true,
      image: 'https://cdn-icons-png.flaticon.com/512/15/15874.png'
    },
    {
      name: 'Wireless Headphones',
      price: 29.99,
      category: 'Electronics',
      available: true,
      image: 'https://cdn-icons-png.flaticon.com/512/869/869636.png'
    },
    {
      name: 'Smart Watch',
      price: 49.99,
      category: 'Electronics',
      available: true,
      image: 'https://cdn-icons-png.flaticon.com/512/633/633611.png'
    },
    {
      name: 'Gaming Controller',
      price: 34.99,
      category: 'Electronics',
      available: true,
      image: 'https://cdn-icons-png.flaticon.com/512/686/686589.png'
    },
    {
      name: 'LED Lamp',
      price: 19.99,
      category: 'Accessories',
      available: true,
      image: 'https://cdn-icons-png.flaticon.com/512/1048/1048941.png'
    },
    {
      name: 'Backpack',
      price: 39.99,
      category: 'Accessories',
      available: false,
      image: 'https://cdn-icons-png.flaticon.com/512/892/892458.png'
    }
  ];

  get filteredProducts() {
    if (this.selectedCategory === 'All') {
      return this.products;
    }
    return this.products.filter(p => p.category === this.selectedCategory);
  }

  addToCart(product: any) {
    if (!product.available) {
      alert(product.name + ' is out of stock!');
      return;
    }

    this.cartCount++;
    this.totalPrice += product.price;
  }
}
