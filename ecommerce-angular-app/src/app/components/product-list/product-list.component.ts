import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../models/product.model';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { selectAllProducts, selectProductsError, selectProductsLoading } from 'src/store/product/product.selector';
import { loadProducts } from 'src/store/product/product.action';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  // products: Product[] = [];
  products$: Observable<Product[]>;
  loading$: Observable<boolean>;
  error$: Observable<any>;

  // constructor(private productService: ProductService) {}
   constructor(private store: Store) {
    this.products$ = this.store.select(selectAllProducts);
    this.loading$ = this.store.select(selectProductsLoading);
    this.error$ = this.store.select(selectProductsError);
  }

  ngOnInit(): void {
    this.fetchProducts();
  }

  fetchProducts(): void {
     this.store.dispatch(loadProducts());
  }

  gotoProductDetails(productId: number): void {
    // Logic to navigate to product details page
    console.log(`Navigating to details of product with ID: ${productId}`);
  } 
}