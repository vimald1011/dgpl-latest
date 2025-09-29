import { ExtraOptions, RouterModule, Routes } from '@angular/router';
import { ServiceLayoutComponent } from './service-product/service-layout/service-layout.component';
import { HomeComponent } from './components/home/home.component';
import { AllProjectsComponent } from './service-product/all-projects/all-projects.component';
import { NgModule } from '@angular/core';
import { ContactUsFormComponent } from './components/contact-us-form/contact-us-form.component';
import { AboutUsComponent } from './components/about-us/about-us.component';
import { CareerComponent } from './components/career/career.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'services/:serviceType',
    component: ServiceLayoutComponent,
  },
  {
    path: 'projects',
    component: AllProjectsComponent,
  },
  {
    path: 'contact',
    component: ContactUsFormComponent,
  },
  {
    path: 'about',
    component: AboutUsComponent,
  },
  {
    path: 'career',
    component: CareerComponent,
  },
];

const routerOptions: ExtraOptions = {
  scrollPositionRestoration: 'top', // 👈 this is the key
};

@NgModule({
  imports: [RouterModule.forRoot(routes, routerOptions)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
