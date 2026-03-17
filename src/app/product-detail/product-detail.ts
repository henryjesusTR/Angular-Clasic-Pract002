import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { productsListMocks } from '../mocks/products.mock';
import  ProductModel  from '../model/products.model';

@Component({
  selector: 'app-product-detail',
  standalone: false,
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail implements OnInit  {
  constructor(private _route: ActivatedRoute) { }

  id: number | null = null;
  product: ProductModel | null = null;
  productList: ProductModel[] = productsListMocks;

  ngOnInit(): void {
    this._route.params.subscribe(params => {
      const rawId = params['id'];
      this.id = rawId ? Number(rawId) : null;

      if (this.id !== null && Number.isNaN(this.id)) {
        this.id = null;
      }

      this.product = this.productList.find((item) => item.id === this.id) ?? null;
      console.log('ID del producto:', this.id);
      console.log('Producto encontrado:', this.product);
      
    });

  }
}
