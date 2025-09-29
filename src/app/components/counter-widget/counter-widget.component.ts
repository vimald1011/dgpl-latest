import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-counter-widget',
  imports: [],
  templateUrl: './counter-widget.component.html',
  styleUrl: './counter-widget.component.css',
})
export class CounterWidgetComponent implements OnInit {
  clientsCount = 16;
  projectsCount = 20;
  yearExperience = 2;
  employeesCount = 7;

  targetClients = 80;
  targetProjects = 100;
  targetExperience = 11;
  targetEmployees = 35;

  @ViewChild('counterSection', { static: true }) counterSection!: ElementRef;

  ngOnInit(): void {
    const obsever = new IntersectionObserver(
      (entries) => {
        entries.forEach((entery) => {
          if (entery.isIntersecting) {
            this.animateCount('clientsCount', this.targetClients, 2000);
            this.animateCount('projectsCount', this.targetProjects, 2000);
            this.animateCount('yearExperience', this.targetExperience, 2000);
            this.animateCount('employeesCount', this.targetEmployees, 2000);
            obsever.unobserve(this.counterSection.nativeElement);
          }
        });
      },
      {
        threshold: 0.5,
      }
    );

    obsever.observe(this.counterSection.nativeElement);
  }

  animateCount(
    property:
      | 'clientsCount'
      | 'projectsCount'
      | 'yearExperience'
      | 'employeesCount',
    target: number,
    duration: number
  ) {
    let start = 0;
    const startTime = performance.now();
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      this[property] = Math.floor(progress * target);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        this[property] = target;
      }
    };

    requestAnimationFrame(animate);
  }
}
