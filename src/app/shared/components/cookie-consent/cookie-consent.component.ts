import { Component, OnInit, PLATFORM_ID, Inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';

@Component({
  selector: 'app-cookie-consent',
  imports: [],
  templateUrl: './cookie-consent.component.html',
  styleUrl: './cookie-consent.component.scss'
})
export class CookieConsentComponent implements OnInit {
  private isBrowser: boolean;
  private readonly CONSENT_KEY = 'saninro_cookie_consent';

  isVisible = signal<boolean>(false);

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.checkConsent();
    }
  }

  private checkConsent(): void {
    const consent = localStorage.getItem(this.CONSENT_KEY);
    
    if (!consent) {
      // Show banner after a short delay
      setTimeout(() => {
        this.isVisible.set(true);
        this.animateIn();
      }, 2000);
    }
  }

  private animateIn(): void {
    gsap.fromTo('.cookie-consent',
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }
    );
  }

  private animateOut(callback: () => void): void {
    gsap.to('.cookie-consent', {
      y: 100,
      opacity: 0,
      duration: 0.3,
      ease: 'power3.in',
      onComplete: callback
    });
  }

  acceptAll(): void {
    this.saveConsent({ essential: true, analytics: true, marketing: true });
  }

  acceptEssential(): void {
    this.saveConsent({ essential: true, analytics: false, marketing: false });
  }

  private saveConsent(preferences: { essential: boolean; analytics: boolean; marketing: boolean }): void {
    if (!this.isBrowser) return;

    localStorage.setItem(this.CONSENT_KEY, JSON.stringify({
      ...preferences,
      timestamp: new Date().toISOString()
    }));

    this.animateOut(() => {
      this.isVisible.set(false);
    });
  }

  openPreferences(): void {
    // Could open a modal with detailed preferences
    // For now, just accept essential
    this.acceptEssential();
  }
}