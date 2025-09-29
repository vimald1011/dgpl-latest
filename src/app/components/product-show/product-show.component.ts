import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { ServiceWorksService } from '../../services/service-works.service';

@Component({
  selector: 'app-product-show',
  imports: [],
  templateUrl: './product-show.component.html',
  styleUrl: './product-show.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ProductShowComponent implements OnInit {
  products: any[] = [];
  constructor(private _product: ServiceWorksService) {}
  ngOnInit() {
    this.products = this._product.getProducts();
  }
}
