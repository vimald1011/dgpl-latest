import { Component } from '@angular/core';
import { NavAllComponent } from '../../service-product/nav-all/nav-all.component';
import { FooterSectionComponent } from '../footer-section/footer-section.component';
import { GetTouchComponent } from '../get-touch/get-touch.component';
import { Job } from '../../models/job.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-career',
  imports: [
    NavAllComponent,
    FooterSectionComponent,
    GetTouchComponent,
    CommonModule,
  ],
  templateUrl: './career.component.html',
  styleUrl: './career.component.css',
})
export class CareerComponent {
  jobs: Job[] = [
    {
      id: 'job-001',
      title: 'Project Manager',
      department: 'Engineering and Management',
      location: 'Bangalore, India',
      vacancy: 1,
      experience: '10-12 years',
      description: 'We are looking for a project manager...',
      skills: [
        'Team management',
        'Project handling',
        'Cost managing',
        'Technical knowledge of Highway Engineering',
      ],
      applyLink: 'www.google.com',
    },
    {
      id: 'job-002',
      title: 'Site Engineer',
      department: 'Engineering and Management',
      location: 'Bangalore, India',
      vacancy: 2,
      experience: '10-12 years',
      description: 'We are looking for a project manager...',
      skills: [
        'Team management',
        'Project handling',
        'Cost managing',
        'Technical knowledge of Highway Engineering',
      ],
      applyLink: 'www.google.com',
    },
    {
      id: 'job-003',
      title: 'Site Supervisor',
      department: 'Engineering and Management',
      location: 'Bangalore, India',
      vacancy: 5,
      experience: '10-12 years',
      description: 'We are looking for a project manager...',
      skills: [
        'Team management',
        'Project handling',
        'Cost managing',
        'Technical knowledge of Highway Engineering',
      ],
      applyLink: 'www.google.com',
    },
  ];

  selectedJob: Job | null = null;

  openJobModal(job: Job) {
    this.selectedJob = job;
  }
}
