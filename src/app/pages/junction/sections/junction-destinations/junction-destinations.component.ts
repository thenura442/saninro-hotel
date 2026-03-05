import { Component, OnInit, OnDestroy, PLATFORM_ID, Inject, ElementRef, ViewChild, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface Destination {
  name: string;
  description: string;
  image: string;
  timeValue: string;
  timeUnit: string;
  route: string;
}

@Component({
  selector: 'app-junction-destinations',
  imports: [FadeInDirective],
  templateUrl: './junction-destinations.component.html',
  styleUrl: './junction-destinations.component.scss'
})
export class JunctionDestinationsComponent implements OnInit, OnDestroy {
  @ViewChild('destinationsWrapper') wrapperRef!: ElementRef<HTMLDivElement>;
  @ViewChild('track') trackRef!: ElementRef<HTMLDivElement>;

  private isBrowser: boolean;
  private isDragging = false;
  private startX = 0;
  private scrollStart = 0;
  private dragOffset = 0;

  isDraggingState = signal<boolean>(false);

  destinations: Destination[] = [
    {
      name: 'Ella',
      description: 'Misty mountains, Nine Arch Bridge, tea plantations and hiking trails.',
      image: 'https://images.unsplash.com/photo-1586523969989-5be5ea1f0844?w=600&q=85',
      timeValue: '7-8',
      timeUnit: 'hours',
      route: 'Via Udarata Menike'
    },
    {
      name: 'Kandy',
      description: 'Temple of the Tooth, Perahera festival, and hill country charm.',
      image: 'https://images.unsplash.com/photo-1588598198321-f84c6f4f31b1?w=600&q=85',
      timeValue: '2.5',
      timeUnit: 'hours',
      route: 'Via Intercity Express'
    },
    {
      name: 'Galle',
      description: 'UNESCO Dutch Fort, boutique streets, and stunning coastal scenery.',
      image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=600&q=85',
      timeValue: '3.5',
      timeUnit: 'hours',
      route: 'Via Coastal Line'
    },
    {
      name: 'Nuwara Eliya',
      description: '"Little England" — tea estates, cool climate, colonial architecture.',
      image: 'https://images.unsplash.com/photo-1590123558283-bef4fa5fd5f5?w=600&q=85',
      timeValue: '5-6',
      timeUnit: 'hours',
      route: 'Via Nanu Oya Station'
    },
    {
      name: 'Anuradhapura',
      description: 'Ancient capital, sacred Bo Tree, stupas, and UNESCO heritage sites.',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=85',
      timeValue: '4-5',
      timeUnit: 'hours',
      route: 'Via Northern Line'
    }
  ];

  // Duplicate for infinite scroll effect
  get allDestinations(): Destination[] {
    return [...this.destinations, ...this.destinations];
  }

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.setupDragListeners();
    }
  }

  ngOnDestroy(): void {
    if (this.isBrowser) {
      this.removeDragListeners();
    }
  }

  private setupDragListeners(): void {
    setTimeout(() => {
      if (!this.wrapperRef?.nativeElement) return;

      const wrapper = this.wrapperRef.nativeElement;

      // Mouse events
      wrapper.addEventListener('mousedown', this.onMouseDown.bind(this));
      wrapper.addEventListener('mousemove', this.onMouseMove.bind(this));
      wrapper.addEventListener('mouseup', this.onMouseUp.bind(this));
      wrapper.addEventListener('mouseleave', this.onMouseUp.bind(this));

      // Touch events
      wrapper.addEventListener('touchstart', this.onTouchStart.bind(this), { passive: true });
      wrapper.addEventListener('touchmove', this.onTouchMove.bind(this), { passive: true });
      wrapper.addEventListener('touchend', this.onTouchEnd.bind(this));
    }, 100);
  }

  private removeDragListeners(): void {
    if (!this.wrapperRef?.nativeElement) return;

    const wrapper = this.wrapperRef.nativeElement;
    wrapper.removeEventListener('mousedown', this.onMouseDown.bind(this));
    wrapper.removeEventListener('mousemove', this.onMouseMove.bind(this));
    wrapper.removeEventListener('mouseup', this.onMouseUp.bind(this));
    wrapper.removeEventListener('mouseleave', this.onMouseUp.bind(this));
    wrapper.removeEventListener('touchstart', this.onTouchStart.bind(this));
    wrapper.removeEventListener('touchmove', this.onTouchMove.bind(this));
    wrapper.removeEventListener('touchend', this.onTouchEnd.bind(this));
  }

  private onMouseDown(e: MouseEvent): void {
    this.isDragging = true;
    this.isDraggingState.set(true);
    this.startX = e.pageX;
    this.scrollStart = this.getCurrentTranslateX();
    this.pauseAnimation();
  }

  private onMouseMove(e: MouseEvent): void {
    if (!this.isDragging) return;
    e.preventDefault();
    this.dragOffset = e.pageX - this.startX;
    this.setTranslateX(this.scrollStart + this.dragOffset);
  }

  private onMouseUp(): void {
    if (!this.isDragging) return;
    this.isDragging = false;
    this.isDraggingState.set(false);
    this.resumeAnimation();
  }

  private onTouchStart(e: TouchEvent): void {
    this.isDragging = true;
    this.isDraggingState.set(true);
    this.startX = e.touches[0].pageX;
    this.scrollStart = this.getCurrentTranslateX();
    this.pauseAnimation();
  }

  private onTouchMove(e: TouchEvent): void {
    if (!this.isDragging) return;
    this.dragOffset = e.touches[0].pageX - this.startX;
    this.setTranslateX(this.scrollStart + this.dragOffset);
  }

  private onTouchEnd(): void {
    if (!this.isDragging) return;
    this.isDragging = false;
    this.isDraggingState.set(false);
    this.resumeAnimation();
  }

  private getCurrentTranslateX(): number {
    if (!this.trackRef?.nativeElement) return 0;
    const style = window.getComputedStyle(this.trackRef.nativeElement);
    const matrix = new DOMMatrix(style.transform);
    return matrix.m41;
  }

  private setTranslateX(x: number): void {
    if (!this.trackRef?.nativeElement) return;
    this.trackRef.nativeElement.style.transform = `translateX(${x}px)`;
  }

  private pauseAnimation(): void {
    if (!this.trackRef?.nativeElement) return;
    const currentX = this.getCurrentTranslateX();
    this.trackRef.nativeElement.style.animation = 'none';
    this.trackRef.nativeElement.style.transform = `translateX(${currentX}px)`;
  }

  private resumeAnimation(): void {
    if (!this.trackRef?.nativeElement) return;
    this.trackRef.nativeElement.style.animation = '';
    this.trackRef.nativeElement.style.transform = '';
  }
}