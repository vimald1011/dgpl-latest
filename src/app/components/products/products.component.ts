import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ServiceWorksService } from '../../services/service-works.service';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ProductsComponent implements OnInit {
  products: any[] = [];
  constructor(private _product: ServiceWorksService) {}
  ngOnInit() {
    this.products = this._product.getProducts();
  }
}
