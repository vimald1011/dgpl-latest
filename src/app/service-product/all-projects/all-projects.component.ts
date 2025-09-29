import { Component } from '@angular/core';
import { NavAllComponent } from '../nav-all/nav-all.component';
import { ContactComponent } from '../../components/contact/contact.component';
import { FooterSectionComponent } from '../../components/footer-section/footer-section.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-all-projects',
  imports: [
    NavAllComponent,
    ContactComponent,
    FooterSectionComponent,
    CommonModule,
  ],
  templateUrl: './all-projects.component.html',
  styleUrl: './all-projects.component.css',
})
export class AllProjectsComponent {
  projects: any[] = [
    {
      project_name: 'Re wall',
      project_location: 'Raipur, chhattisgarh',
      project_url: '',
      project_image: 'images/re-wall.jpg',
      client: 'Royal Infraconstru Ltd.',
      work_type: 'Re wall',
      area: '44,524 sq.mt.',
      duration: '14 months',
      status: 'Completed',
      photos: [
        'images/re-wall.jpg',
        'images/gurugram2.jpg',
        'images/gurugram3.jpg',
      ],
    },

    {
      project_name: 'slop protection',
      project_location: 'Raipur, chhattisgarh',
      project_url: '',
      project_image: 'images/re-wall.jpg',
      client: 'Royal Infraconstru Ltd.',
      work_type: 'Re wall',
      area: '44,524 sq.mt.',
      duration: '14 months',
      status: 'Completed',
    },

    {
      project_name: 'gabion',
      project_location: 'Raipur, chhattisgarh',
      project_url: '',
      project_image: 'images/re-wall.jpg',
      client: 'Royal Infraconstru Ltd.',
      work_type: 'Re wall',
      area: '44,524 sq.mt.',
      duration: '14 months',
      status: 'Completed',
    },

    {
      project_name: 'crash barrier',
      project_location: 'Raipur, chhattisgarh',
      project_url: '',
      project_image: 'images/re-wall.jpg',
      client: 'Royal Infraconstru Ltd.',
      work_type: 'Re wall',
      area: '44,524 sq.mt.',
      duration: '14 months',
      status: 'Completed',
    },

    {
      project_name: 'Re wall',
      project_location: 'Raipur, chhattisgarh',
      project_url: '',
      project_image: 'images/re-wall.jpg',
      client: 'Royal Infraconstru Ltd.',
      work_type: 'Re wall',
      area: '44,524 sq.mt.',
      duration: '14 months',
      status: 'Completed',
    },

    {
      project_name: 'Re wall',
      project_location: 'Raipur, chhattisgarh',
      project_url: '',
      project_image: 'images/re-wall.jpg',
      client: 'Royal Infraconstru Ltd.',
      work_type: 'Re wall',
      area: '44,524 sq.mt.',
      duration: '14 months',
      status: 'Completed',
    },
  ];

  selectedProject: any = null;

  openModal(project: any) {
    this.selectedProject = project;
  }
}
