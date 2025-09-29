import { Component, OnInit } from '@angular/core';
import { ServiceWorksService } from '../../services/service-works.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-serviceworks',
  imports: [RouterLink],
  templateUrl: './serviceworks.component.html',
  styleUrl: './serviceworks.component.css',
})
export class ServiceworksComponent implements OnInit {
  servicesData: any[] = [];
  constructor(private _services: ServiceWorksService) {}
  ngOnInit() {
    this.servicesData = this._services.getServices();
  }
}
