import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';

@Component({
  selector: 'app-scroll-text',
  imports: [],
  templateUrl: './scroll-text.component.html',
  styleUrl: './scroll-text.component.css',
})
export class ScrollTextComponent implements OnInit, AfterViewInit, OnDestroy {
  // Use @ViewChild to get a reference to the <ul> element in the template
  @ViewChild('wordList') wordListRef!: ElementRef<HTMLUListElement>;

  private animationName = 'scrollUpDynamic'; // A unique name for our dynamic keyframes
  private styleElement: HTMLStyleElement | null = null; // To store the created style tag for cleanup

  // These constants mimic your SCSS variables
  private readonly ITEM_COUNT = 5;
  private readonly ANIMATION_DURATION = 10; // in seconds

  constructor() {}

  ngOnInit(): void {
    // Initialization logic for your component (if any)
    // Avoid DOM manipulation here as the view might not be fully initialized
  }

  ngAfterViewInit(): void {
    // `wordListRef` is guaranteed to be available here
    this.createAndInjectDynamicKeyframes();
    this.applyAnimationToElement();
  }

  /**
   * Generates the @keyframes CSS rule dynamically based on ITEM_COUNT
   * and injects it into the document's <head>.
   */
  private createAndInjectDynamicKeyframes(): void {
    const keyframesContent: string[] = [];

    // Loop to create keyframes similar to SCSS @for loop
    for (let i = 1; i < this.ITEM_COUNT; i++) {
      const startPercentage = i * 25 - 10;
      const endPercentage = i * 25;
      const translateYValue = (-100 / this.ITEM_COUNT) * i;

      keyframesContent.push(`
        ${startPercentage}%, ${endPercentage}% {
          transform: translateY(${translateYValue}%);
        }
      `);
    }

    // Construct the full @keyframes rule string
    // Added 0% and 100% for smooth looping and defined start/end
    const finalTranslateYForLoop =
      (-100 / this.ITEM_COUNT) * (this.ITEM_COUNT - 1); // Transform to last item's position

    const keyframesRule = `
      @keyframes ${this.animationName} {
        0% { transform: translateY(0%); }
        ${keyframesContent.join('')}
        100% { transform: translateY(${finalTranslateYForLoop}%); } /* Ensure it ends at the last item's position for seamless loop */
      }
    `;

    // Create a new <style> element
    this.styleElement = document.createElement('style');
    this.styleElement.type = 'text/css';
    this.styleElement.textContent = keyframesRule;

    // Append the <style> element to the document's <head>
    document.head.appendChild(this.styleElement);
  }

  /**
   * Applies the dynamically generated animation to the <ul> element.
   */
  private applyAnimationToElement(): void {
    if (this.wordListRef && this.wordListRef.nativeElement) {
      // Set the animation property using the dynamically generated animation name
      this.wordListRef.nativeElement.style.animation = `${this.animationName} ${this.ANIMATION_DURATION}s infinite`;
    }
  }

  /**
   * Cleans up the dynamically added <style> element when the component is destroyed.
   * This is crucial to prevent memory leaks.
   */
  ngOnDestroy(): void {
    if (this.styleElement && this.styleElement.parentNode) {
      this.styleElement.parentNode.removeChild(this.styleElement);
    }
  }
}
