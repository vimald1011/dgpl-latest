import { Component } from '@angular/core';
import { ServiceWorksService } from '../../services/service-works.service';
import { Router, RouterLink } from '@angular/router';
import { ViewportScroller } from '@angular/common';

@Component({
  selector: 'app-footer-section',
  imports: [RouterLink],
  templateUrl: './footer-section.component.html',
  styleUrl: './footer-section.component.css',
})
export class FooterSectionComponent {
  services: any[] = [];
  products: any[] = [];

  constructor(
    private _serPro: ServiceWorksService,
    private _route: Router,
    private viewportScroller: ViewportScroller
  ) {}
  ngOnInit() {
    this.services = this._serPro.getServices();
    this.products = this._serPro.getProducts();
  }

  navigateHome() {
    // this._route.navigateByUrl('/');
    this.viewportScroller.scrollToPosition([1, 1]);
  }
}
