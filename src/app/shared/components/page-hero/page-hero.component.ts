import { 
  Component, 
  Input, 
  OnInit, 
  OnDestroy, 
  AfterViewInit,
  ElementRef,
  ViewChild,
  PLATFORM_ID,
  Inject,
  ChangeDetectionStrategy 
} from '@angular/core';
import { isPlatformBrowser, NgClass, NgStyle } from '@angular/common';
import { HeroBadgeComponent } from '../hero-badge/hero-badge.component';
import { ScrollIndicatorComponent } from '../scroll-indicator/scroll-indicator.component';
import { CtaButtonComponent } from '../cta-button/cta-button.component';
import { IconName } from '../icon/icon.component';
import { AnimationService } from '../../../core/services/animation/animation.service';
import { MediaService } from '../../../core/services/media/media.service';
import { FadeInDirective } from '../../directives/fade-in/fade-in.directive';
import { ParallaxDirective } from '../../directives/parallax/parallax.directive';

@Component({
  selector: 'app-page-hero',
  imports: [
    NgClass,
    NgStyle,
    HeroBadgeComponent,
    ScrollIndicatorComponent,
    CtaButtonComponent,
    FadeInDirective,
    ParallaxDirective
  ],
  templateUrl: './page-hero.component.html',
  styleUrl: './page-hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PageHeroComponent implements OnInit, AfterViewInit, OnDestroy {
  // Content
  @Input() badge: string = '';
  @Input() badgeIcon: IconName | '' = '';
  @Input({ required: true }) title!: string;
  @Input() subtitle: string = '';
  @Input() description: string = '';

  // CTA
  @Input() ctaLabel: string = '';
  @Input() ctaLink: string = '';
  @Input() ctaIcon: IconName | '' = 'arrow-right';
  @Input() secondaryCtaLabel: string = '';
  @Input() secondaryCtaLink: string = '';

  // Background
  @Input() backgroundImage: string = '';
  @Input() backgroundVideo: string = '';
  @Input() overlayOpacity: number = 0.6;
  @Input() overlayGradient: 'left' | 'center' | 'full' = 'left';

  // Layout
  @Input() height: 'full' | 'large' | 'medium' | 'small' = 'full';
  @Input() contentAlign: 'left' | 'center' | 'right' = 'left';
  @Input() contentMaxWidth: string = '700px';

  // Features
  @Input() showScrollIndicator: boolean = true;
  @Input() parallax: boolean = true;
  @Input() grain: boolean = true;

  @ViewChild('heroContent') heroContent!: ElementRef;

  optimizedBgImage: string = '';
  isBrowser: boolean;

  constructor(
    private animationService: AnimationService,
    private mediaService: MediaService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (this.backgroundImage) {
      this.optimizedBgImage = this.mediaService.getImageUrl(this.backgroundImage, {
        width: 1920,
        quality: 80
      });
    }
  }

  ngAfterViewInit(): void {
    if (this.isBrowser) {
      this.animateContent();
    }
  }

  ngOnDestroy(): void {
    this.animationService.killAllScrollTriggers();
  }

  private animateContent(): void {
    this.animationService.animate(() => {
      const content = this.heroContent?.nativeElement;
      if (!content) return;

      const elements = content.querySelectorAll('.hero-animate');
      this.animationService.staggerIn(elements, {
        stagger: 0.1,
        y: 30,
        duration: 0.8
      });
    });
  }

  get overlayStyle(): Record<string, string> {
    const opacity = this.overlayOpacity;
    
    switch (this.overlayGradient) {
      case 'left':
        return {
          background: `linear-gradient(90deg, rgba(18,18,18,${opacity * 1.2}) 0%, rgba(18,18,18,${opacity * 0.8}) 50%, rgba(18,18,18,${opacity * 0.4}) 100%)`
        };
      case 'center':
        return {
          background: `radial-gradient(ellipse at center, rgba(18,18,18,${opacity * 0.5}) 0%, rgba(18,18,18,${opacity}) 100%)`
        };
      case 'full':
      default:
        return {
          background: `rgba(18,18,18,${opacity})`
        };
    }
  }

  get heightClass(): string {
    return `hero-height-${this.height}`;
  }
}