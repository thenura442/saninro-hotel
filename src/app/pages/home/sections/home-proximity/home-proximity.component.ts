import { Component, OnInit, PLATFORM_ID, Inject, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface ProximityCard {
  icon: string;
  distance: string;
  unit: string;
  name: string;
  description: string;
}

@Component({
  selector: 'app-home-proximity',
  imports: [FadeInDirective],
  templateUrl: './home-proximity.component.html',
  styleUrl: './home-proximity.component.scss'
})
export class HomeProximityComponent implements OnInit {
  @ViewChildren('counterEl') counterElements!: QueryList<ElementRef>;

  private isBrowser: boolean;
  private countersAnimated = false;

  cards: ProximityCard[] = [
    {
      icon: 'train',
      distance: '100',
      unit: 'Meters',
      name: 'Ragama Railway Station',
      description: 'Main line junction to Kandy, Ella, and 30+ destinations'
    },
    {
      icon: 'university',
      distance: '200',
      unit: 'Meters',
      name: 'Medical Faculty',
      description: 'University of Kelaniya - ideal for academics and families'
    },
    {
      icon: 'hospital',
      distance: '400-600',
      unit: 'Meters',
      name: 'Major Hospitals',
      description: 'Melsta, Leesons & Ragama General within walking distance'
    },
    {
      icon: 'basilica',
      distance: '2',
      unit: 'Kilometers',
      name: 'Thewatta Basilica',
      description: 'National Shrine - perfect for pilgrims and spiritual travelers'
    }
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.setupCounterAnimation();
    }
  }

  private setupCounterAnimation(): void {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.countersAnimated) {
          this.countersAnimated = true;
          this.animateCounters();
        }
      });
    }, { threshold: 0.3 });

    setTimeout(() => {
      const section = document.querySelector('.proximity-hub');
      if (section) {
        observer.observe(section);
      }
    }, 100);
  }

  private animateCounters(): void {
    this.counterElements.forEach((el, index) => {
      const target = this.cards[index].distance;
      
      // Skip non-numeric values
      if (target.includes('-')) {
        return;
      }

      const endValue = parseInt(target);
      if (isNaN(endValue)) return;

      let current = 0;
      const duration = 1500;
      const startTime = performance.now();

      const updateCounter = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        current = Math.floor(easeProgress * endValue);
        el.nativeElement.textContent = current;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          el.nativeElement.textContent = target;
        }
      };

      requestAnimationFrame(updateCounter);
    });
  }

  getIconPath(icon: string): string {
    switch (icon) {
      case 'train':
        return 'M4 3h16a2 2 0 012 2v16a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2z M4 9h16 M8 6h0 M12 6h0';
      case 'university':
        return 'M22 10v6M2 10l10-5 10 5-10 5z M6 12v5c0 2 6 3 6 3s6-1 6-3v-5';
      case 'hospital':
        return 'M3 21h18M9 8h1M9 12h1M9 16h1M14 8h1M14 12h1M14 16h1 M4 4h16a1 1 0 011 1v16H3V5a1 1 0 011-1z';
      case 'basilica':
        return 'M18 2H6a2 2 0 00-2 2v16l8-4 8 4V4a2 2 0 00-2-2z';
      default:
        return '';
    }
  }
}