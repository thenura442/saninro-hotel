import { Component, Input, Output, EventEmitter, OnInit, OnDestroy, PLATFORM_ID, Inject, OnChanges } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { gsap } from 'gsap';

interface NavLink {
  label: string;
  path: string;
}

@Component({
  selector: 'app-mobile-menu',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './mobile-menu.component.html',
  styleUrl: './mobile-menu.component.scss'
})
export class MobileMenuComponent implements OnInit, OnDestroy, OnChanges {
  @Input() isOpen = false;
  @Output() closeMenu = new EventEmitter<void>();

  private isBrowser: boolean;

  navLinks: NavLink[] = [
    { label: 'Home', path: '/' },
    { label: 'Stay', path: '/stay' },
    { label: 'Taste', path: '/taste' },
    { label: 'Celebrate', path: '/celebrate' },
    { label: 'Oasis', path: '/oasis' },
    { label: 'Junction', path: '/junction' },
    { label: 'Offers', path: '/offers' },
    { label: 'Contact', path: '/contact' }
  ];

  contactInfo = {
    phone: '+94 11 295 8888',
    email: 'hello@saninro.com',
    address: '28 Mahabage Road, Ragama 11010'
  };

  socialLinks = [
    { label: 'Instagram', url: '#' },
    { label: 'Facebook', url: '#' },
    { label: 'TripAdvisor', url: '#' }
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.handleBodyScroll();
    }
  }

  ngOnDestroy(): void {
    if (this.isBrowser) {
      document.body.style.overflow = '';
    }
  }

  private handleBodyScroll(): void {
    if (this.isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  ngOnChanges(): void {
    if (this.isBrowser) {
      this.handleBodyScroll();
      
      if (this.isOpen) {
        this.animateOpen();
      }
    }
  }

  private animateOpen(): void {
    gsap.fromTo('.mobile-menu-overlay',
      { opacity: 0 },
      { opacity: 1, duration: 0.3, ease: 'power2.out' }
    );

    gsap.fromTo('.mobile-menu-drawer',
      { x: '100%' },
      { x: '0%', duration: 0.4, ease: 'power3.out' }
    );

    gsap.fromTo('.mobile-menu-link',
      { opacity: 0, x: 30 },
      { 
        opacity: 1, 
        x: 0, 
        duration: 0.4, 
        stagger: 0.05, 
        delay: 0.2,
        ease: 'power2.out' 
      }
    );

    gsap.fromTo('.mobile-menu-footer',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.4, delay: 0.5, ease: 'power2.out' }
    );
  }

  onClose(): void {
    if (this.isBrowser) {
      gsap.to('.mobile-menu-drawer', {
        x: '100%',
        duration: 0.3,
        ease: 'power3.in'
      });

      gsap.to('.mobile-menu-overlay', {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in',
        onComplete: () => {
          this.closeMenu.emit();
        }
      });
    } else {
      this.closeMenu.emit();
    }
  }

  onLinkClick(): void {
    this.onClose();
  }

  onOverlayClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('mobile-menu-overlay')) {
      this.onClose();
    }
  }

  /**
   * Get formatted phone link (removes spaces for tel: href)
   */
  getPhoneLink(): string {
    return 'tel:' + this.contactInfo.phone.replace(/\s/g, '');
  }

  /**
   * Get formatted email link
   */
  getEmailLink(): string {
    return 'mailto:' + this.contactInfo.email;
  }
}