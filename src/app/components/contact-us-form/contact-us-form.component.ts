import { Component } from '@angular/core';
import { NavAllComponent } from '../../service-product/nav-all/nav-all.component';
import { FooterSectionComponent } from '../footer-section/footer-section.component';

@Component({
  selector: 'app-contact-us-form',
  imports: [NavAllComponent, FooterSectionComponent],
  templateUrl: './contact-us-form.component.html',
  styleUrl: './contact-us-form.component.css',
})
export class ContactUsFormComponent {}
