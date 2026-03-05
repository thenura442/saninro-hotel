import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface BrowserInfo {
  name: string;
  version: string;
  isMobile: boolean;
  isIOS: boolean;
  isAndroid: boolean;
  isSafari: boolean;
  isChrome: boolean;
  isFirefox: boolean;
  isEdge: boolean;
  supportsWebP: boolean;
  supportsAvif: boolean;
  supportsViewTransitions: boolean;
  prefersReducedMotion: boolean;
  prefersDarkMode: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class BrowserService {
  private isBrowser: boolean;
  private browserInfo: BrowserInfo | null = null;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    
    if (this.isBrowser) {
      this.browserInfo = this.detectBrowser();
      this.applyBrowserFixes();
    }
  }

  /**
   * Detect browser information
   */
  private detectBrowser(): BrowserInfo {
    const ua = navigator.userAgent;

    const isIOS = /iPad|iPhone|iPod/.test(ua);
    const isAndroid = /Android/.test(ua);
    const isMobile = isIOS || isAndroid || /Mobile/.test(ua);

    const isSafari = /Safari/.test(ua) && !/Chrome/.test(ua);
    const isChrome = /Chrome/.test(ua) && !/Edge/.test(ua);
    const isFirefox = /Firefox/.test(ua);
    const isEdge = /Edge|Edg/.test(ua);

    // Get browser version
    let name = 'Unknown';
    let version = '';

    if (isChrome) {
      name = 'Chrome';
      version = ua.match(/Chrome\/(\d+)/)?.[1] || '';
    } else if (isSafari) {
      name = 'Safari';
      version = ua.match(/Version\/(\d+)/)?.[1] || '';
    } else if (isFirefox) {
      name = 'Firefox';
      version = ua.match(/Firefox\/(\d+)/)?.[1] || '';
    } else if (isEdge) {
      name = 'Edge';
      version = ua.match(/Edg\/(\d+)/)?.[1] || '';
    }

    return {
      name,
      version,
      isMobile,
      isIOS,
      isAndroid,
      isSafari,
      isChrome,
      isFirefox,
      isEdge,
      supportsWebP: this.checkWebPSupport(),
      supportsAvif: false, // Will be checked async if needed
      supportsViewTransitions: 'startViewTransition' in document,
      prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      prefersDarkMode: window.matchMedia('(prefers-color-scheme: dark)').matches
    };
  }

  /**
   * Check WebP support
   */
  private checkWebPSupport(): boolean {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    return canvas.toDataURL('image/webp').startsWith('data:image/webp');
  }

  /**
   * Apply browser-specific fixes
   */
  private applyBrowserFixes(): void {
    if (!this.browserInfo) return;

    // iOS Safari 100vh fix
    if (this.browserInfo.isIOS) {
      this.fixIOSViewportHeight();
    }

    // Safari smooth scroll fix
    if (this.browserInfo.isSafari) {
      document.documentElement.style.scrollBehavior = 'smooth';
    }

    // Add browser class to body
    document.body.classList.add(`browser-${this.browserInfo.name.toLowerCase()}`);
    
    if (this.browserInfo.isMobile) {
      document.body.classList.add('is-mobile');
    }

    if (this.browserInfo.isIOS) {
      document.body.classList.add('is-ios');
    }

    if (this.browserInfo.prefersReducedMotion) {
      document.body.classList.add('reduced-motion');
    }
  }

  /**
   * Fix iOS viewport height issue
   */
  private fixIOSViewportHeight(): void {
    const setVH = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);
    };

    setVH();
    window.addEventListener('resize', setVH);
    window.addEventListener('orientationchange', setVH);
  }

  /**
   * Get browser info
   */
  getBrowserInfo(): BrowserInfo | null {
    return this.browserInfo;
  }

  /**
   * Check if running in browser
   */
  isPlatformBrowser(): boolean {
    return this.isBrowser;
  }

  /**
   * Check if mobile device
   */
  isMobile(): boolean {
    return this.browserInfo?.isMobile ?? false;
  }

  /**
   * Check if iOS
   */
  isIOS(): boolean {
    return this.browserInfo?.isIOS ?? false;
  }

  /**
   * Check if Safari
   */
  isSafari(): boolean {
    return this.browserInfo?.isSafari ?? false;
  }

  /**
   * Check if touch device
   */
  isTouchDevice(): boolean {
    if (!this.isBrowser) return false;
    
    return (
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      (navigator as any).msMaxTouchPoints > 0
    );
  }

  /**
   * Check if user prefers reduced motion
   */
  prefersReducedMotion(): boolean {
    return this.browserInfo?.prefersReducedMotion ?? false;
  }

  /**
   * Check if view transitions are supported
   */
  supportsViewTransitions(): boolean {
    return this.browserInfo?.supportsViewTransitions ?? false;
  }

  /**
   * Get safe area insets (for notched devices)
   */
  getSafeAreaInsets(): { top: number; bottom: number; left: number; right: number } {
    if (!this.isBrowser) {
      return { top: 0, bottom: 0, left: 0, right: 0 };
    }

    const computedStyle = getComputedStyle(document.documentElement);

    return {
      top: parseInt(computedStyle.getPropertyValue('--sat') || '0', 10),
      bottom: parseInt(computedStyle.getPropertyValue('--sab') || '0', 10),
      left: parseInt(computedStyle.getPropertyValue('--sal') || '0', 10),
      right: parseInt(computedStyle.getPropertyValue('--sar') || '0', 10)
    };
  }

  /**
   * Check online status
   */
  isOnline(): boolean {
    if (!this.isBrowser) return true;
    return navigator.onLine;
  }

  /**
   * Get connection type (if available)
   */
  getConnectionType(): string | null {
    if (!this.isBrowser) return null;
    
    const connection = (navigator as any).connection;
    return connection?.effectiveType || null;
  }
}