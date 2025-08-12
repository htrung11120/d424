import { Component } from '@angular/core';
import { ProductService, Product } from '../../services/product.service';

@Component({
  selector: 'app-create-order',
  template: `
    <div class="container py-4">
      <h2>Create Product</h2>
      <form (ngSubmit)="createProduct()" #productForm="ngForm">
        <div class="mb-3">
          <label class="form-label">Name</label>
          <input
            type="text"
            class="form-control"
            [(ngModel)]="product.name"
            name="name"
            required
          />
        </div>
        <div class="mb-3">
          <label class="form-label">Description</label>
          <input
            type="text"
            class="form-control"
            [(ngModel)]="product.description"
            name="description"
            required
          />
        </div>
        <div class="mb-3">
          <label class="form-label">Price</label>
          <input
            type="number"
            class="form-control"
            [(ngModel)]="product.price"
            name="price"
            required
          />
        </div>
        <div class="mb-3">
          <label class="form-label">Category</label>
          <input
            type="text"
            class="form-control"
            [(ngModel)]="product.category"
            name="category"
            required
          />
        </div>
        <div class="mb-3">
          <label class="form-label">Stock</label>
          <input
            type="number"
            class="form-control"
            [(ngModel)]="product.stock"
            name="stock"
            required
          />
        </div>
        <button type="submit" class="btn btn-primary">Create Product</button>
      </form>
      <div *ngIf="createdProduct" class="alert alert-success mt-3">
        Product created! ID: {{ createdProduct.id }}
      </div>
    </div>
  `,
})
export class CreateOrderComponent {
  product: Partial<Product> = {
    name: '',
    description: '',
    price: 0,
    category: '',
    stock: 0,
  };
  createdProduct: Product | null = null;

  constructor(private productService: ProductService) {}

  createProduct() {
    this.productService.createProduct(this.product as Product).subscribe({
      next: (product) => {
        this.createdProduct = product;
        this.product = {
          name: '',
          description: '',
          price: 0,
          category: '',
          stock: 0,
        };
      },
      error: (err) => {
        alert('Failed to create product.');
        console.error(err);
      },
    });
  }
}
