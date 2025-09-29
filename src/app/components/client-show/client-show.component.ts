import {
  Component,
  AfterViewInit,
  ViewChild,
  ElementRef,
  CUSTOM_ELEMENTS_SCHEMA,
} from '@angular/core';

@Component({
  selector: 'app-client-show',
  templateUrl: './client-show.component.html',
  styleUrls: ['./client-show.component.css'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ClientShowComponent implements AfterViewInit {
  @ViewChild('swiperRef', { static: false }) swiperRef!: ElementRef;

  ngAfterViewInit() {
    const swiperEl = this.swiperRef.nativeElement;
    swiperEl.breakpoints = {
      320: { slidesPerView: 2 },
      640: { slidesPerView: 2 },
      1024: { slidesPerView: 4 },
    };
  }
}
