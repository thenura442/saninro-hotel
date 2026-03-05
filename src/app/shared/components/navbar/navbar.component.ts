import {
  Component,
  OnInit,
  OnDestroy,
  PLATFORM_ID,
  Inject,
  HostListener,
  signal,
  computed
} from '@angular/core';
import { isPlatformBrowser, NgClass } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { IconComponent } from '../icon/icon.component';
import { CtaButtonComponent } from '../cta-button/cta-button.component';
import { ScrollService } from '../../../core/services/scroll/scroll.service';
import { BreakpointService } from '../../../core/services/breakpoint/breakpoint.service';
import { AnalyticsService } from '../../../core/services/analytics/analytics.service';

interface NavLink {
  label: string;
  path: string;
}

@Component({
  selector: 'app-navbar',
  imports: [NgClass, RouterLink, RouterLinkActive, IconComponent, CtaButtonComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit, OnDestroy {
  // Signals for reactive state
  isScrolled = signal(false);
  isMobileMenuOpen = signal(false);
  isHidden = signal(false);

  // Computed classes
  navClasses = computed(() => ({
    'navbar': true,
    'navbar-scrolled': this.isScrolled(),
    'navbar-hidden': this.isHidden(),
    'navbar-menu-open': this.isMobileMenuOpen()
  }));

  // Navigation links
  navLinks: NavLink[] = [
    { label: 'Stay', path: '/stay' },
    { label: 'Taste', path: '/taste' },
    { label: 'Celebrate', path: '/celebrate' },
    { label: 'Oasis', path: '/oasis' },
    { label: 'Junction', path: '/junction' },
    { label: 'Offers', path: '/offers' },
    { label: 'Contact', path: '/contact' }
  ];

  private lastScrollPosition = 0;
  private scrollThreshold = 100;
  private hideThreshold = 300;
  private routerSubscription: Subscription | null = null;
  private isBrowser: boolean;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router,
    private scrollService: ScrollService,
    private breakpointService: BreakpointService,
    private analyticsService: AnalyticsService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (!this.isBrowser) return;

    // Close mobile menu on route change
    this.routerSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.closeMobileMenu();
      });
  }

  ngOnDestroy(): void {
    this.routerSubscription?.unsubscribe();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (!this.isBrowser) return;

    const currentScroll = window.scrollY;

    // Update scrolled state
    this.isScrolled.set(currentScroll > this.scrollThreshold);

    // Hide/show navbar on scroll direction (only on desktop)
    if (!this.breakpointService.isMobile() && currentScroll > this.hideThreshold) {
      if (currentScroll > this.lastScrollPosition) {
        // Scrolling down
        this.isHidden.set(true);
      } else {
        // Scrolling up
        this.isHidden.set(false);
      }
    } else {
      this.isHidden.set(false);
    }

    this.lastScrollPosition = currentScroll;
  }

  toggleMobileMenu(): void {
    const newState = !this.isMobileMenuOpen();
    this.isMobileMenuOpen.set(newState);

    if (newState) {
      this.scrollService.lockScroll();
    } else {
      this.scrollService.unlockScroll();
    }
  }

  closeMobileMenu(): void {
    if (this.isMobileMenuOpen()) {
      this.isMobileMenuOpen.set(false);
      this.scrollService.unlockScroll();
    }
  }

  onNavLinkClick(link: NavLink): void {
    this.analyticsService.trackClick(`Nav - ${link.label}`, 'Navbar');
    this.closeMobileMenu();
  }

  onBookNowClick(): void {
    this.analyticsService.trackCTA('Book Now', 'Navbar');
  }
}