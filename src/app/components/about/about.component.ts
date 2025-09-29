import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  images = [
    'images/gabion-1.jpg',
    'images/reWall-1.jpg',
    'images/reWall-2.jpg',
  ];
  currentImage = this.images[0];
  currentIndex = 0;

  constructor(private route: Router) {}

  ngOnInit() {
    setInterval(() => this.nextSlide(), 5000);
  }

  nextSlide() {
    const slices = Array.from(
      document.querySelectorAll('.image-slice')
    ) as HTMLElement[];

    // Animate out
    slices.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = this.getOutTransform(i);
    });

    setTimeout(() => {
      // Switch to next image
      this.currentIndex = (this.currentIndex + 1) % this.images.length;
      this.currentImage = this.images[this.currentIndex];

      // Reset position for next image
      slices.forEach((el, i) => {
        el.style.transform = this.getInTransform(i);
        el.style.opacity = '1';
      });
    }, 800); // Match with CSS transition
  }

  getOutTransform(index: number) {
    const directions = [
      'translateX(-100%)',
      'translateY(-100%)',
      'translateY(100%)',
      'translateX(100%)',
    ];
    return directions[index];
  }

  getInTransform(index: number) {
    return 'translateX(0) translateY(0)';
  }

  navigateToAboutUS() {
    this.route.navigateByUrl('/about');
  }
}
