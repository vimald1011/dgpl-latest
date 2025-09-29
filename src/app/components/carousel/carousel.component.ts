import { Component } from '@angular/core';
import { ReCarouselSplitComponent } from '../re-carousel-split/re-carousel-split.component';

@Component({
  selector: 'app-carousel',
  imports: [],
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.css',
})
export class CarouselComponent {
  carouselItems = [
    {
      id: 0,
      image_url: 'images/reWall-5.jpg',
    },
    {
      id: 1,
      image_url: 'images/reWall-6.jpg',
    },
    {
      id: 2,
      image_url: 'images/gabion-1.jpg',
    },
  ];
}
