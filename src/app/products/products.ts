import { Component } from '@angular/core';
import { productsListMocks } from '../mocks/products.mock';
import  ProductModel  from '../model/products.model';


@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {

  productsList: ProductModel[] = productsListMocks;

  trackByProductId(_index: number, product: ProductModel): number {
    console.log('TrackByProductId called for product:', product.id);   
    return product.id; 
  }
}
