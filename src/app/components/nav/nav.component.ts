import { Component, HostListener, OnInit } from '@angular/core';

import { CommonModule, ViewportScroller } from '@angular/common';
import { ServiceWorksService } from '../../services/service-works.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-nav',
  imports: [CommonModule, RouterLink],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css',
})
export class NavComponent implements OnInit {
  isServiceClicked: boolean = false;
  isProductClicked: boolean = false;
  isSerClicked: boolean = false;
  isProClicked: boolean = false;
  isNavBtnClicked: boolean = false;
  isScrolledEnough = false;
  services: any[] = [];

  constructor(
    private _services: ServiceWorksService,
    private viewportScroller: ViewportScroller
  ) {}

  ngOnInit() {
    this.services = this._services.getServices();
  }

  @HostListener('window:scroll', ['$event'])
  onWindowScroll() {
    const scrollPosition = window.scrollY || document.documentElement.scrollTop;
    const totalHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const scrollPercentage = (scrollPosition / totalHeight) * 100;

    this.isScrolledEnough = scrollPercentage >= 5;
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

  scrollToProducts() {
    this.viewportScroller.scrollToAnchor('products');
  }
}
