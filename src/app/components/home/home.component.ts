import { Component } from '@angular/core';
import { NavComponent } from '../nav/nav.component';
import { AboutComponent } from '../about/about.component';
import { CarouselComponent } from '../carousel/carousel.component';
import { CounterWidgetComponent } from '../counter-widget/counter-widget.component';
import { ServiceworksComponent } from '../serviceworks/serviceworks.component';
import { DiscriptionComponent } from '../discription/discription.component';
import { ClientShowComponent } from '../client-show/client-show.component';
import { GetTouchComponent } from '../get-touch/get-touch.component';
import { ContactComponent } from '../contact/contact.component';
import { FooterSectionComponent } from '../footer-section/footer-section.component';
import { ScrollTextComponent } from '../scroll-text/scroll-text.component';
import { ProductShowComponent } from '../product-show/product-show.component';

@Component({
  selector: 'app-home',
  imports: [
    NavComponent,
    AboutComponent,
    CarouselComponent,
    CounterWidgetComponent,
    ServiceworksComponent,
    DiscriptionComponent,
    ClientShowComponent,
    GetTouchComponent,
    ContactComponent,
    FooterSectionComponent,
    ScrollTextComponent,
    ProductShowComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {}
