import { Component, OnInit, OnDestroy, PLATFORM_ID, Inject, ElementRef, ViewChild } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface TimelineStop {
  stopNumber: string;
  label: string;
  title: string;
  description: string;
  timeValue: string;
  timeUnit: string;
  icon: string;
  isDestination?: boolean;
}

@Component({
  selector: 'app-junction-journey',
  imports: [FadeInDirective],
  templateUrl: './junction-journey.component.html',
  styleUrl: './junction-journey.component.scss'
})
export class JunctionJourneyComponent implements OnInit, OnDestroy {
  @ViewChild('timeline') timelineRef!: ElementRef<HTMLDivElement>;
  @ViewChild('timelineProgress') progressRef!: ElementRef<HTMLDivElement>;

  private isBrowser: boolean;
  private scrollHandler: (() => void) | null = null;

  activeNodes: boolean[] = [false, false, false, false];

  stops: TimelineStop[] = [
    {
      stopNumber: '01',
      label: 'Arrival',
      title: 'Bandaranaike Intl. Airport',
      description: 'Land in Sri Lanka. Our private shuttle picks you up instantly.',
      timeValue: '40',
      timeUnit: 'Minutes via Highway',
      icon: 'plane'
    },
    {
      stopNumber: '02',
      label: 'Rest & Refuel',
      title: 'Saninro Hotel Ragama',
      description: 'Shower, sleep, and grab a meal at Cloud 7.',
      timeValue: 'CHECK',
      timeUnit: 'IN & Refresh',
      icon: 'hotel'
    },
    {
      stopNumber: '03',
      label: 'Departure',
      title: 'Ragama Railway Station',
      description: 'We carry your bags to the platform. All express trains stop here.',
      timeValue: '100',
      timeUnit: 'Meters Walk',
      icon: 'clock'
    },
    {
      stopNumber: '04',
      label: 'The Destination',
      title: 'Ella & The Hill Country',
      description: 'The world-famous train journey through tea plantations.',
      timeValue: '8-9',
      timeUnit: 'Hours Scenic Ride',
      icon: 'mountain',
      isDestination: true
    }
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.scrollHandler = this.updateTimeline.bind(this);
      window.addEventListener('scroll', this.scrollHandler);
      
      // Initial update after view init
      setTimeout(() => this.updateTimeline(), 100);
    }
  }

  ngOnDestroy(): void {
    if (this.isBrowser && this.scrollHandler) {
      window.removeEventListener('scroll', this.scrollHandler);
    }
  }

  private updateTimeline(): void {
    if (!this.timelineRef?.nativeElement || !this.progressRef?.nativeElement) return;
    if (window.innerWidth < 1024) return;

    const timeline = this.timelineRef.nativeElement;
    const rect = timeline.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const timelineTop = rect.top;
    const timelineHeight = rect.height;

    let progress = 0;
    if (timelineTop < windowHeight * 0.6) {
      progress = Math.min(1, (windowHeight * 0.6 - timelineTop) / timelineHeight);
    }

    this.progressRef.nativeElement.style.height = `${progress * 100}%`;

    // Update active nodes
    this.activeNodes = this.stops.map((_, index) => {
      const nodeProgress = (index + 1) / this.stops.length;
      return progress >= nodeProgress - 0.1;
    });
  }

  isNodeActive(index: number): boolean {
    return this.activeNodes[index] || false;
  }

  getIconPath(icon: string): string {
    switch (icon) {
      case 'plane':
        return 'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z';
      case 'hotel':
        return 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10';
      case 'clock':
        return 'M12 12m-10 0a10 10 0 1020 0 10 10 0 10-20 0 M12 6v6l4 2';
      case 'mountain':
        return 'M8 3l4 8 5-5 5 15H2L8 3z';
      default:
        return '';
    }
  }

  isEven(index: number): boolean {
    return index % 2 === 1;
  }
}