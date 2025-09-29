import { Component } from '@angular/core';
import { NavAllComponent } from '../../service-product/nav-all/nav-all.component';
import { FooterSectionComponent } from '../footer-section/footer-section.component';
import { ContactComponent } from '../contact/contact.component';

@Component({
  selector: 'app-about-us',
  imports: [NavAllComponent, FooterSectionComponent, ContactComponent],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.css',
})
export class AboutUsComponent {}
