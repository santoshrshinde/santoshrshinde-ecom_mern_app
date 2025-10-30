import { ActionReducerMap } from '@ngrx/store';
import { productsReducer, ProductsState } from './product/product.reducer';

export interface AppState {
  products: ProductsState;
}

export const reducers: ActionReducerMap<AppState> = {
  products: productsReducer
};