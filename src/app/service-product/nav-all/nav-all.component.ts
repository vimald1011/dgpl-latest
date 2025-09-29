import { Component, OnInit } from '@angular/core';
import { ServiceWorksService } from '../../services/service-works.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-nav-all',
  imports: [CommonModule, RouterLink],
  templateUrl: './nav-all.component.html',
  styleUrl: './nav-all.component.css',
})
export class NavAllComponent implements OnInit {
  isServiceClicked: boolean = false;
  isProductClicked: boolean = false;
  isSerClicked: boolean = false;
  isProClicked: boolean = false;
  isNavBtnClicked: boolean = false;
  services: any[] = [];
  products: any[] = [];

  constructor(private _services: ServiceWorksService) {}

  ngOnInit() {
    this.services = this._services.getServices();
    this.products = this._services.getProducts();
  }

  showService() {
    this.isServiceClicked = !this.isServiceClicked;
  }

  showProduct() {
    this.isProductClicked = !this.isProductClicked;
  }
  showClickService() {
    this.isSerClicked = !this.isSerClicked;
  }

  showClickProduct() {
    this.isProClicked = !this.isProClicked;
  }

  showNavBar() {
    this.isNavBtnClicked = !this.isNavBtnClicked;
  }
}
