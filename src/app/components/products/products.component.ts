import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ProductService, Product } from '../../services/product.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  newProduct: Product = {
    name: '',
    description: '',
    price: 0,
    category: '',
    stock: 0,
  };
  editingProduct: Product | null = null;
  searchTerm: string = '';
  lastSearchTerm: string = '';
  validationError: string = '';
  highlightSearch(name: string): string {
    if (!this.lastSearchTerm || !this.lastSearchTerm.trim()) return name;
    const re = new RegExp(`(${this.lastSearchTerm})`, 'gi');
    return name.replace(re, '<mark>$1</mark>');
  }

  constructor(
    private productService: ProductService,
    private http: HttpClient
  ) {}
  downloadProductReport(): void {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    let sellerId: number | null = null;
    let userRole: string | null = null;
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        sellerId = user.id;
        userRole = user.role?.toLowerCase() || null;
      } catch (e) {
        sellerId = null;
      }
    }
    let url = 'http://localhost:8081/api/products/report/pdf';
    if (userRole === 'seller' && sellerId) {
      url += `?sellerId=${sellerId}`;
    }
    const headers = token
      ? {
          headers: { Authorization: `Bearer ${token}` },
          responseType: 'blob' as 'json',
        }
      : { responseType: 'blob' as 'json' };
    this.http.get(url, headers).subscribe({
      next: (blob: any) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'products_report.pdf';
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: (err) => {
        console.error('Download error:', err);
      },
    });
  }

  ngOnInit(): void {
    const userStr = localStorage.getItem('user');
    let sellerId: number | null = null;
    let userRole: string | null = null;
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        sellerId = user.id;
        userRole = user.role?.toLowerCase() || null;
      } catch (e) {
        sellerId = null;
      }
    }
    if (userRole === 'seller' && sellerId) {
      this.fetchProductsBySeller(sellerId);
    } else {
      this.fetchProducts();
    }
  }

  fetchProductsBySeller(sellerId: number): void {
    this.productService.getProductsBySellerId(sellerId).subscribe({
      next: (products) => {
        this.products = products;
      },
      error: (err) => {
        console.error('Failed to fetch products for seller:', err);
      },
    });
  }

  fetchProducts(): void {
    this.productService.getAllProducts().subscribe({
      next: (products) => {
        this.products = products;
      },
      error: (err) => {
        console.error('Failed to fetch products:', err);
      },
    });
  }

  get filteredProducts(): Product[] {
    if (!this.lastSearchTerm.trim()) return this.products;
    return this.products.filter((p) =>
      p.name.toLowerCase().includes(this.lastSearchTerm.trim().toLowerCase())
    );
  }

  onSearch(): void {
    this.lastSearchTerm = this.searchTerm;
  }

  createProduct(): void {
    // Validate fields
    if (
      !this.newProduct.name.trim() ||
      !this.newProduct.description.trim() ||
      !this.newProduct.category.trim() ||
      this.newProduct.price <= 0 ||
      this.newProduct.stock < 0
    ) {
      this.validationError = 'All product fields must be filled and valid.';
      return;
    }
    this.validationError = '';
    // Attach seller info to the product
    const userStr = localStorage.getItem('user');
    let sellerId: number | null = null;
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        sellerId = user.id;
      } catch (e) {
        sellerId = null;
      }
    }
    const productToCreate: any = { ...this.newProduct };
    if (sellerId) {
      productToCreate.seller = { id: sellerId };
    }
    this.productService.createProduct(productToCreate).subscribe({
      next: (product) => {
        // After creating, reload the product list from backend
        const userStr = localStorage.getItem('user');
        let sellerId: number | null = null;
        let userRole: string | null = null;
        if (userStr) {
          try {
            const user = JSON.parse(userStr);
            sellerId = user.id;
            userRole = user.role?.toLowerCase() || null;
          } catch (e) {
            sellerId = null;
          }
        }
        if (userRole === 'seller' && sellerId) {
          this.fetchProductsBySeller(sellerId);
        } else {
          this.fetchProducts();
        }
        this.newProduct = {
          name: '',
          description: '',
          price: 0,
          category: '',
          stock: 0,
        };
      },
      error: (err) => {
        console.error('Failed to create product:', err);
      },
    });
  }

  editProduct(product: Product): void {
    this.editingProduct = { ...product };
  }

  updateProduct(): void {
    if (!this.editingProduct || !this.editingProduct.id) return;
    this.productService
      .updateProduct(this.editingProduct.id, this.editingProduct)
      .subscribe({
        next: (updated) => {
          this.fetchProducts();
          this.editingProduct = null;
        },
        error: (err) => {
          console.error('Failed to update product:', err);
        },
      });
  }

  deleteProduct(id?: number): void {
    if (!id) return;
    this.productService.deleteProduct(id).subscribe({
      next: () => {
        window.location.reload();
      },
      error: (err) => {
        console.error('Failed to delete product:', err);
      },
    });
  }

  cancelEdit(): void {
    this.editingProduct = null;
  }
}
