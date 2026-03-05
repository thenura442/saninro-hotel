import { 
  Component, 
  Input, 
  OnInit, 
  OnDestroy, 
  ElementRef, 
  ViewChild,
  PLATFORM_ID,
  Inject,
  ChangeDetectionStrategy 
} from '@angular/core';
import { isPlatformBrowser, NgClass } from '@angular/common';
import { FadeInDirective } from '../../directives/fade-in/fade-in.directive';
import { ViewportDirective } from '../../directives/viewport/viewport.directive';

export interface StatData {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  description?: string;
}

@Component({
  selector: 'app-stat-item',
  imports: [NgClass, FadeInDirective, ViewportDirective],
  templateUrl: './stat-item.component.html',
  styleUrl: './stat-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatItemComponent implements OnInit, OnDestroy {
  @Input({ required: true }) stat!: StatData;
  @Input() animated: boolean = true;
  @Input() animationDuration: number = 2000;
  @Input() dark: boolean = false;
  @Input() align: 'left' | 'center' | 'right' = 'center';

  @ViewChild('valueEl') valueEl!: ElementRef<HTMLElement>;

  displayValue = 0;
  private animationFrame: number | null = null;
  private hasAnimated = false;
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (!this.animated) {
      this.displayValue = this.stat.value;
    }
  }

  ngOnDestroy(): void {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
  }

  onViewportEnter(): void {
    if (this.hasAnimated || !this.animated || !this.isBrowser) return;
    this.hasAnimated = true;
    this.animateValue();
  }

  private animateValue(): void {
    const startTime = performance.now();
    const startValue = 0;
    const endValue = this.stat.value;
    const duration = this.animationDuration;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function (ease-out-expo)
      const easeProgress = 1 - Math.pow(2, -10 * progress);
      
      this.displayValue = Math.round(startValue + (endValue - startValue) * easeProgress);

      if (progress < 1) {
        this.animationFrame = requestAnimationFrame(animate);
      } else {
        this.displayValue = endValue;
      }
    };

    this.animationFrame = requestAnimationFrame(animate);
  }
}