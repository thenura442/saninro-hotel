import { Injectable, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

export interface SeoConfig {
  title: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article';
  twitterCard?: 'summary' | 'summary_large_image';
}

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  private baseTitle = 'Saninro Hotel';
  private baseUrl = 'https://saninro.com';
  private defaultImage = 'https://saninro.com/assets/images/og-image.jpg';

  constructor(
    private meta: Meta,
    private titleService: Title,
    private router: Router,
    @Inject(DOCUMENT) private document: Document
  ) {
    this.initRouteListener();
  }

  /**
   * Listen to route changes
   */
  private initRouteListener(): void {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        // Update canonical URL on route change
        this.updateCanonicalUrl();
      });
  }

  /**
   * Update all SEO tags
   */
  update(config: SeoConfig): void {
    const {
      title,
      description,
      keywords,
      image = this.defaultImage,
      url,
      type = 'website',
      twitterCard = 'summary_large_image'
    } = config;

    // Title
    const fullTitle = title.includes(this.baseTitle) 
      ? title 
      : `${title} | ${this.baseTitle}`;
    this.titleService.setTitle(fullTitle);

    // Meta description
    if (description) {
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ property: 'og:description', content: description });
      this.meta.updateTag({ name: 'twitter:description', content: description });
    }

    // Keywords
    if (keywords) {
      this.meta.updateTag({ name: 'keywords', content: keywords });
    }

    // Open Graph
    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({ property: 'og:type', content: type });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ property: 'og:url', content: url || this.getCurrentUrl() });

    // Twitter
    this.meta.updateTag({ name: 'twitter:card', content: twitterCard });
    this.meta.updateTag({ name: 'twitter:title', content: fullTitle });
    this.meta.updateTag({ name: 'twitter:image', content: image });

    // Canonical URL
    this.updateCanonicalUrl(url);
  }

  /**
   * Update page title only
   */
  setTitle(title: string): void {
    const fullTitle = title.includes(this.baseTitle) 
      ? title 
      : `${title} | ${this.baseTitle}`;
    this.titleService.setTitle(fullTitle);
    this.meta.updateTag({ property: 'og:title', content: fullTitle });
  }

  /**
   * Update meta description only
   */
  setDescription(description: string): void {
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ name: 'twitter:description', content: description });
  }

  /**
   * Update canonical URL
   */
  updateCanonicalUrl(url?: string): void {
    const canonicalUrl = url || this.getCurrentUrl();
    
    let linkElement = this.document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    
    if (!linkElement) {
      linkElement = this.document.createElement('link');
      linkElement.setAttribute('rel', 'canonical');
      this.document.head.appendChild(linkElement);
    }
    
    linkElement.setAttribute('href', canonicalUrl);
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
  }

  /**
   * Add structured data (JSON-LD)
   */
  setStructuredData(data: object): void {
    // Remove existing
    const existingScript = this.document.querySelector('script[type="application/ld+json"]');
    if (existingScript) {
      existingScript.remove();
    }

    // Add new
    const script = this.document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(data);
    this.document.head.appendChild(script);
  }

  /**
   * Set hotel structured data
   */
  setHotelStructuredData(): void {
    const hotelData = {
      '@context': 'https://schema.org',
      '@type': 'Hotel',
      name: 'Saninro Hotel',
      description: 'Luxury transit hotel in Ragama, Sri Lanka. 100m from Ragama Railway Station.',
      url: this.baseUrl,
      telephone: '+94112958888',
      email: 'hello@saninro.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '28 Mahabage Road',
        addressLocality: 'Ragama',
        postalCode: '11010',
        addressCountry: 'LK'
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 7.0273,
        longitude: 79.9234
      },
      amenityFeature: [
        { '@type': 'LocationFeatureSpecification', name: 'Swimming Pool' },
        { '@type': 'LocationFeatureSpecification', name: 'Restaurant' },
        { '@type': 'LocationFeatureSpecification', name: 'Free WiFi' },
        { '@type': 'LocationFeatureSpecification', name: 'Free Parking' }
      ],
      starRating: {
        '@type': 'Rating',
        ratingValue: '4'
      }
    };

    this.setStructuredData(hotelData);
  }

  /**
   * Get current full URL
   */
  private getCurrentUrl(): string {
    const path = this.router.url.split('?')[0];
    return `${this.baseUrl}${path}`;
  }

  /**
   * Set robots meta
   */
  setRobots(content: 'index, follow' | 'noindex, nofollow' | 'noindex, follow'): void {
    this.meta.updateTag({ name: 'robots', content });
  }
}