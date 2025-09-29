import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-re-carousel-split',
  imports: [CommonModule],
  templateUrl: './re-carousel-split.component.html',
  styleUrl: './re-carousel-split.component.css',
})
export class ReCarouselSplitComponent {
  @Input() carouselItems: {
    image_url: string;
    heading?: string;
    paragraph?: string;
  }[] = [];

  currentIndex = 0;
  autoSlideInterval: any;
  touchStartX = 0;
  touchEndX = 0;

  onTouchStart(event: TouchEvent) {
    this.touchStartX = event.changedTouches[0].screenX;
  }

  onTouchEnd(event: TouchEvent) {
    this.touchEndX = event.changedTouches[0].screenX;
    this.handleSwipe();
  }

  handleSwipe() {
    const delta = this.touchEndX - this.touchStartX;
    if (Math.abs(delta) > 50) {
      if (delta > 0) this.prevSlide(); // swipe right
      else this.nextSlide(); // swipe left
    }
  }

  get currentImage() {
    return this.carouselItems[this.currentIndex]?.image_url || '';
  }

  ngOnInit(): void {
    this.startAutoSlide();
  }

  startAutoSlide() {
    this.autoSlideInterval = setInterval(() => this.nextSlide(), 5000);
  }

  pauseAutoSlide() {
    clearInterval(this.autoSlideInterval);
  }

  nextSlide() {
    this.animateOut('next');
    setTimeout(() => {
      this.currentIndex = (this.currentIndex + 1) % this.carouselItems.length;
      this.animateIn();
    }, 1000);
  }

  prevSlide() {
    this.animateOut('prev');
    setTimeout(() => {
      this.currentIndex =
        (this.currentIndex - 1 + this.carouselItems.length) %
        this.carouselItems.length;
      this.animateIn();
    }, 1000);
  }

  goToSlide(index: number) {
    if (index === this.currentIndex) return;
    this.animateOut('next');
    setTimeout(() => {
      this.currentIndex = index;
      this.animateIn();
    }, 800);
  }

  animateOut(direction: 'next' | 'prev') {
    const slices = Array.from(
      document.querySelectorAll('.image-slice')
    ) as HTMLElement[];
    slices.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = this.getOutTransform(i, direction);
    });
  }

  animateIn() {
    const slices = Array.from(
      document.querySelectorAll('.image-slice')
    ) as HTMLElement[];
    slices.forEach((el, i) => {
      el.style.transform = this.getInTransform(i);
      el.style.opacity = '1';
    });
  }

  getOutTransform(index: number, direction: 'next' | 'prev') {
    const directionsNext = [
      'translateX(-100%)',
      'translateY(-100%)',
      'translateY(100%)',
      'translateX(100%)',
    ];
    const directionsPrev = [
      'translateX(100%)',
      'translateY(100%)',
      'translateY(-100%)',
      'translateX(-100%)',
    ];
    return direction === 'next' ? directionsNext[index] : directionsPrev[index];
  }

  getInTransform(index: number) {
    return 'translateX(0) translateY(0)';
  }
}
