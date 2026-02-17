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
      image: 'https://images.unsplash.com/photo-1678930427302-381e63fbe826?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHBob25lJTIwY2FzZXxlbnwwfHwwfHx8MA%3D%3D'
    },
    {
      name: 'Wireless Headphones',
      price: 29.99,
      category: 'Electronics',
      available: true,
      image: 'https://media.istockphoto.com/id/2234517677/photo/black-wireless-headphones.webp?a=1&b=1&s=612x612&w=0&k=20&c=0JJn6mCTiVXiXTytCTTi52uph9TADQvxtWLKJbkRpcE='
    },
    {
      name: 'Smart Watch',
      price: 49.99,
      category: 'Electronics',
      available: true,
      image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c21hcnQlMjB3YXRjaHxlbnwwfHwwfHx8MA%3D%3D'
    },
    {
      name: 'Gaming Controller',
      price: 34.99,
      category: 'Electronics',
      available: true,
      image: 'https://media.istockphoto.com/id/1239190356/photo/black-joystick-isolated-on-white-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=rQsYiE1L1dlNLQOJpDjI9kFowSP752e02_08OMEAyAs='
    },
    {
      name: 'LED Lamp',
      price: 19.99,
      category: 'Accessories',
      available: true,
      image: 'https://plus.unsplash.com/premium_photo-1672166939591-b2547bd18fca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TEVEJTIwbGFtcHxlbnwwfHwwfHx8MA%3D%3D'
    },
    {
      name: 'Backpack',
      price: 39.99,
      category: 'Accessories',
      available: false,
      image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YmFja3BhY2t8ZW58MHx8MHx8fDA%3D'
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
