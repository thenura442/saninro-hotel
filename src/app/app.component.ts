import { Component, OnInit, OnDestroy, PLATFORM_ID, Inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Shared Components
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { PreloaderComponent } from './shared/components/preloader/preloader.component';
import { PageTransitionComponent } from './shared/components/page-transition/page-transition.component';
import { ToastComponent } from './shared/components/toast/toast.component';
import { MobileMenuComponent } from './shared/components/mobile-menu/mobile-menu.component';
import { ScrollToTopComponent } from './shared/components/scroll-to-top/scroll-to-top.component';
import { CookieConsentComponent } from './shared/components/cookie-consent/cookie-consent.component';
import { LightboxComponent } from './shared/components/lightbox/lightbox.component';

// Services
import { AnimationService } from './core/services/animation/animation.service';
import { PreloaderService } from './core/services/preloader/preloader.service';
import { AnalyticsService } from './core/services/analytics/analytics.service';
import { SeoService } from './core/services/seo/seo.service';
import { BrowserService } from './core/services/browser/browser.service';


@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    NavbarComponent,
    FooterComponent,
    PreloaderComponent,
    PageTransitionComponent,
    ToastComponent,
    MobileMenuComponent,
    ScrollToTopComponent,
    CookieConsentComponent,
    LightboxComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit, OnDestroy {
  showPreloader = true;
  isLoading = true;
  isBrowser: boolean;
  isMobileMenuOpen = signal<boolean>(false);

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private animationService: AnimationService,
    private preloaderService: PreloaderService,
    private analyticsService: AnalyticsService,
    private seoService: SeoService,
    private browserService: BrowserService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    
    if (this.isBrowser) {
      gsap.registerPlugin(ScrollTrigger);
    }
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      // Initialize analytics
      this.analyticsService.init();
      
      // Set hotel structured data
      this.seoService.setHotelStructuredData();
      
      // Check if preloader needed
      this.showPreloader = this.preloaderService.getIsFirstLoad();
      
      if (!this.showPreloader) {
        this.isLoading = false;
        // Make sure site wrapper is visible if skipping preloader
        requestAnimationFrame(() => {
          const siteWrapper = document.getElementById('siteWrapper');
          if (siteWrapper) {
            gsap.set(siteWrapper, { opacity: 1, visibility: 'visible' });
          }
        });
      }
    } else {
      this.showPreloader = false;
      this.isLoading = false;
    }
  }

  ngOnDestroy(): void {
    if (this.isBrowser) {
      this.animationService.killAllScrollTriggers();
    }
  }

  onPreloaderComplete(): void {
    this.showPreloader = false;
    this.isLoading = false;
    
    // Trigger hero animations after preloader completes
    if (this.isBrowser) {
      setTimeout(() => {
        this.animationService.initHeroAnimations();
      }, 100);
    }
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update(v => !v);
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
  }
}