import {
  Component,
  OnInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  PLATFORM_ID,
  Inject
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

@Component({
  selector: 'app-taste-day-night-slider',
  imports: [FadeInDirective],
  templateUrl: './taste-day-night-slider.component.html',
  styleUrl: './taste-day-night-slider.component.scss'
})
export class TasteDayNightSliderComponent implements OnInit, OnDestroy {
  @ViewChild('slider', { static: false }) sliderRef!: ElementRef<HTMLDivElement>;
  @ViewChild('dayImage', { static: false }) dayImageRef!: ElementRef<HTMLDivElement>;
  @ViewChild('container', { static: false }) containerRef!: ElementRef<HTMLDivElement>;

  private isBrowser: boolean;
  private isDragging = false;
  private boundMouseMove: (e: MouseEvent) => void;
  private boundMouseUp: () => void;
  private boundTouchMove: (e: TouchEvent) => void;
  private boundTouchEnd: () => void;

  sliderPosition = 50;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.boundMouseMove = this.onMouseMove.bind(this);
    this.boundMouseUp = this.onMouseUp.bind(this);
    this.boundTouchMove = this.onTouchMove.bind(this);
    this.boundTouchEnd = this.onTouchEnd.bind(this);
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      document.addEventListener('mousemove', this.boundMouseMove);
      document.addEventListener('mouseup', this.boundMouseUp);
      document.addEventListener('touchmove', this.boundTouchMove);
      document.addEventListener('touchend', this.boundTouchEnd);
    }
  }

  ngOnDestroy(): void {
    if (this.isBrowser) {
      document.removeEventListener('mousemove', this.boundMouseMove);
      document.removeEventListener('mouseup', this.boundMouseUp);
      document.removeEventListener('touchmove', this.boundTouchMove);
      document.removeEventListener('touchend', this.boundTouchEnd);
    }
  }

  onMouseDown(): void {
    this.isDragging = true;
  }

  onTouchStart(): void {
    this.isDragging = true;
  }

  private onMouseMove(e: MouseEvent): void {
    if (this.isDragging) {
      this.updateSlider(e.clientX);
    }
  }

  private onMouseUp(): void {
    this.isDragging = false;
  }

  private onTouchMove(e: TouchEvent): void {
    if (this.isDragging && e.touches.length > 0) {
      this.updateSlider(e.touches[0].clientX);
    }
  }

  private onTouchEnd(): void {
    this.isDragging = false;
  }

  private updateSlider(clientX: number): void {
    if (!this.containerRef) return;

    const container = this.containerRef.nativeElement;
    const rect = container.getBoundingClientRect();
    let percentage = ((clientX - rect.left) / rect.width) * 100;
    
    // Clamp between 10% and 90%
    percentage = Math.max(10, Math.min(90, percentage));
    this.sliderPosition = percentage;
  }

  get dayClipPath(): string {
    return `inset(0 ${100 - this.sliderPosition}% 0 0)`;
  }

  get sliderLeft(): string {
    return `${this.sliderPosition}%`;
  }
}