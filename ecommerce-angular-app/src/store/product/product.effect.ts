import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ProductService } from './../../app/core/services/product.service';
import { loadProducts, loadProductsSuccess, loadProductsFailure, addProduct, addProductFailure } from './product.action';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable()
export class ProductsEffects {

  constructor(
    private actions$: Actions,
    private productService: ProductService
  ) {}

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadProducts),
      mergeMap(() =>
        this.productService.getProducts().pipe(
          map(products => loadProductsSuccess({ products })),
          catchError(error => of(loadProductsFailure({ error })))
        )
      )
    )
  );

  postProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(addProduct),
      mergeMap(action =>
        this.productService.createProduct(action.product).pipe(
          map(product => addProduct({ product })),
          catchError(error => of(addProductFailure({ error })))
        )
      )
    )
  );
    

  
}