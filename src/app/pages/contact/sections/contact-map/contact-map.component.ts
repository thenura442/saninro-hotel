import { Component, OnInit, OnDestroy, PLATFORM_ID, Inject, AfterViewInit } from '@angular/core';
import { isPlatformBrowser, NgClass } from '@angular/common';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface MapLocation {
  lat: number;
  lng: number;
  title: string;
  description: string;
  type: 'hotel' | 'transit' | 'medical' | 'religious';
  marker?: string;
}

declare const L: any;

@Component({
  selector: 'app-contact-map',
  imports: [FadeInDirective, NgClass],
  templateUrl: './contact-map.component.html',
  styleUrl: './contact-map.component.scss'
})
export class ContactMapComponent implements OnInit, AfterViewInit, OnDestroy {
  private isBrowser: boolean;
  private map: any;
  private markers: any[] = [];

  activeLocationIndex = 0;

  locations: MapLocation[] = [
    {
      lat: 7.0273,
      lng: 79.9234,
      title: 'Saninro Hotel',
      description: '28 Mahabage Road',
      type: 'hotel',
      marker: 'H'
    },
    {
      lat: 7.0280,
      lng: 79.9245,
      title: 'Ragama Railway Station',
      description: '100m • 2 min walk',
      type: 'transit',
      marker: 'T'
    },
    {
      lat: 7.0260,
      lng: 79.9220,
      title: 'Medical Faculty',
      description: '200m • 3 min walk',
      type: 'medical',
      marker: 'M'
    },
    {
      lat: 7.0250,
      lng: 79.9200,
      title: 'Ragama General Hospital',
      description: '600m • 8 min walk',
      type: 'medical',
      marker: 'M'
    },
    {
      lat: 7.0150,
      lng: 79.9100,
      title: 'Thewatta Basilica',
      description: '2km • 5 min drive',
      type: 'religious',
      marker: 'R'
    }
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    if (this.isBrowser) {
      this.loadLeaflet();
    }
  }

  ngOnDestroy(): void {
    if (this.map) {
      this.map.remove();
    }
  }

  private loadLeaflet(): void {
    // Check if Leaflet is already loaded
    if (typeof L !== 'undefined') {
      this.initMap();
      return;
    }

    // Load Leaflet CSS
    const linkEl = document.createElement('link');
    linkEl.rel = 'stylesheet';
    linkEl.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    document.head.appendChild(linkEl);

    // Load Leaflet JS
    const scriptEl = document.createElement('script');
    scriptEl.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    scriptEl.onload = () => {
      setTimeout(() => this.initMap(), 100);
    };
    document.body.appendChild(scriptEl);
  }

  private initMap(): void {
    if (typeof L === 'undefined') return;

    const mapContainer = document.getElementById('map');
    if (!mapContainer) return;

    this.map = L.map('map', {
      center: [7.0273, 79.9234],
      zoom: 15,
      scrollWheelZoom: false,
      zoomControl: true
    });

    // Use CartoDB Voyager tiles
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '© OpenStreetMap © CartoDB',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(this.map);

    // Add markers
    this.locations.forEach((loc, index) => {
      const isHotel = loc.type === 'hotel';
      const color = this.getMarkerColor(loc.type);

      const icon = L.divIcon({
        className: 'custom-marker',
        html: `<div style="
          background: ${color};
          width: ${isHotel ? '32px' : '24px'};
          height: ${isHotel ? '32px' : '24px'};
          border-radius: 50%;
          border: 3px solid white;
          box-shadow: 0 4px 12px rgba(0,0,0,0.4);
          ${isHotel ? 'animation: pulse 2s infinite;' : ''}
        "></div>`,
        iconSize: [isHotel ? 32 : 24, isHotel ? 32 : 24],
        iconAnchor: [isHotel ? 16 : 12, isHotel ? 16 : 12]
      });

      const marker = L.marker([loc.lat, loc.lng], { icon })
        .addTo(this.map)
        .bindPopup(`
          <div class="map-popup-title">${loc.title}</div>
          <div class="map-popup-desc">${loc.description}</div>
        `);

      this.markers.push(marker);

      // Open hotel popup by default
      if (isHotel) {
        setTimeout(() => marker.openPopup(), 500);
      }
    });

    // Add pulse animation styles
    this.addPulseAnimation();

    // Fix map size
    setTimeout(() => this.map.invalidateSize(), 100);
  }

  private getMarkerColor(type: string): string {
    switch (type) {
      case 'hotel': return '#7B3052';
      case 'transit': return '#B05580';
      case 'medical': return '#C9A86C';
      case 'religious': return '#4A1A30';
      default: return '#7B3052';
    }
  }

  private addPulseAnimation(): void {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes pulse {
        0% { box-shadow: 0 0 0 0 rgba(123, 48, 82, 0.6); }
        70% { box-shadow: 0 0 0 15px rgba(123, 48, 82, 0); }
        100% { box-shadow: 0 0 0 0 rgba(123, 48, 82, 0); }
      }
    `;
    document.head.appendChild(style);
  }

  onLocationClick(index: number): void {
    this.activeLocationIndex = index;
    const location = this.locations[index];

    if (this.map && this.markers[index]) {
      this.map.setView([location.lat, location.lng], 16, { animate: true });
      this.markers[index].openPopup();
    }
  }

  isActive(index: number): boolean {
    return this.activeLocationIndex === index;
  }

  getGoogleMapsUrl(): string {
    return 'https://maps.google.com/?q=7.0273,79.9234';
  }
}