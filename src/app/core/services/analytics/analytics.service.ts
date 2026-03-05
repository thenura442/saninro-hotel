import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
  }
}

export interface AnalyticsEvent {
  action: string;
  category: string;
  label?: string;
  value?: number;
}

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {
  private isBrowser: boolean;
  private initialized = false;
  private ga4Id = environment.ga4Id;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  /**
   * Initialize Google Analytics
   */
  init(): void {
    if (!this.isBrowser || this.initialized || !this.ga4Id) {
      return;
    }

    // Load gtag script
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${this.ga4Id}`;
    document.head.appendChild(script);

    // Initialize gtag
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', this.ga4Id, {
      send_page_view: false // We'll handle page views manually
    });

    this.initialized = true;

    // Track route changes
    this.trackRouteChanges();
  }

  /**
   * Track route changes for page views
   */
  private trackRouteChanges(): void {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.pageView(event.urlAfterRedirects);
      });
  }

  /**
   * Track page view
   */
  pageView(path?: string): void {
    if (!this.isBrowser || !this.initialized) return;

    const pagePath = path || this.router.url;
    const pageTitle = document.title;

    window.gtag('event', 'page_view', {
      page_path: pagePath,
      page_title: pageTitle,
      page_location: window.location.href
    });
  }

  /**
   * Track custom event
   */
  event(event: AnalyticsEvent): void {
    if (!this.isBrowser || !this.initialized) return;

    window.gtag('event', event.action, {
      event_category: event.category,
      event_label: event.label,
      value: event.value
    });
  }

  /**
   * Track button click
   */
  trackClick(buttonName: string, location?: string): void {
    this.event({
      action: 'click',
      category: 'Button',
      label: location ? `${buttonName} - ${location}` : buttonName
    });
  }

  /**
   * Track CTA click
   */
  trackCTA(ctaName: string, destination?: string): void {
    this.event({
      action: 'cta_click',
      category: 'CTA',
      label: destination ? `${ctaName} -> ${destination}` : ctaName
    });
  }

  /**
   * Track form submission
   */
  trackFormSubmission(formName: string, success: boolean): void {
    this.event({
      action: success ? 'form_submit_success' : 'form_submit_error',
      category: 'Form',
      label: formName
    });
  }

  /**
   * Track phone click
   */
  trackPhoneClick(phoneNumber: string): void {
    this.event({
      action: 'phone_click',
      category: 'Contact',
      label: phoneNumber
    });
  }

  /**
   * Track email click
   */
  trackEmailClick(email: string): void {
    this.event({
      action: 'email_click',
      category: 'Contact',
      label: email
    });
  }

  /**
   * Track WhatsApp click
   */
  trackWhatsAppClick(): void {
    this.event({
      action: 'whatsapp_click',
      category: 'Contact',
      label: 'WhatsApp'
    });
  }

  /**
   * Track social link click
   */
  trackSocialClick(platform: string): void {
    this.event({
      action: 'social_click',
      category: 'Social',
      label: platform
    });
  }

  /**
   * Track scroll depth
   */
  trackScrollDepth(percentage: number): void {
    this.event({
      action: 'scroll_depth',
      category: 'Engagement',
      label: `${percentage}%`,
      value: percentage
    });
  }

  /**
   * Track gallery view
   */
  trackGalleryView(galleryName: string, imageIndex?: number): void {
    this.event({
      action: 'gallery_view',
      category: 'Gallery',
      label: galleryName,
      value: imageIndex
    });
  }

  /**
   * Track video play
   */
  trackVideoPlay(videoName: string): void {
    this.event({
      action: 'video_play',
      category: 'Video',
      label: videoName
    });
  }

  /**
   * Track room view
   */
  trackRoomView(roomName: string): void {
    this.event({
      action: 'room_view',
      category: 'Rooms',
      label: roomName
    });
  }

  /**
   * Track offer view
   */
  trackOfferView(offerName: string): void {
    this.event({
      action: 'offer_view',
      category: 'Offers',
      label: offerName
    });
  }

  /**
   * Track booking intent
   */
  trackBookingIntent(roomType?: string): void {
    this.event({
      action: 'booking_intent',
      category: 'Booking',
      label: roomType || 'General'
    });
  }

  /**
   * Track time on page
   */
  trackTimeOnPage(seconds: number, pageName: string): void {
    this.event({
      action: 'time_on_page',
      category: 'Engagement',
      label: pageName,
      value: seconds
    });
  }

  /**
   * Set user properties
   */
  setUserProperties(properties: Record<string, string | number>): void {
    if (!this.isBrowser || !this.initialized) return;

    window.gtag('set', 'user_properties', properties);
  }

  /**
   * Track exception/error
   */
  trackException(description: string, fatal = false): void {
    if (!this.isBrowser || !this.initialized) return;

    window.gtag('event', 'exception', {
      description,
      fatal
    });
  }
}