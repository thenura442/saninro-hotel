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
import { isPlatformBrowser, NgClass } from '@angular/common';
import * as L from 'leaflet';
import { environment } from '../../../../environments/environment';

export interface MapMarker {
  lat: number;
  lng: number;
  title: string;
  description?: string;
  type?: 'hotel' | 'station' | 'landmark' | 'medical' | 'religious';
  active?: boolean;
}

@Component({
  selector: 'app-map',
  imports: [NgClass],
  templateUrl: './map.component.html',
  styleUrl: './map.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MapComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() markers: MapMarker[] = [];
  @Input() center: { lat: number; lng: number } = {
    lat: environment.hotelLat,
    lng: environment.hotelLng
  };
  @Input() zoom: number = 15;
  @Input() height: string = '400px';
  @Input() interactive: boolean = true;

  @ViewChild('mapContainer') mapContainer!: ElementRef<HTMLElement>;

  private map: L.Map | null = null;
  private markersLayer: L.LayerGroup | null = null;
  isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    // Set default hotel marker if no markers provided
    if (this.markers.length === 0) {
      this.markers = [{
        lat: this.center.lat,
        lng: this.center.lng,
        title: 'Saninro Hotel',
        description: '100m from Ragama Railway Station',
        type: 'hotel',
        active: true
      }];
    }
  }

  ngAfterViewInit(): void {
    if (this.isBrowser) {
      // Delay to ensure container is rendered
      setTimeout(() => {
        this.initMap();
      }, 100);
    }
  }

  ngOnDestroy(): void {
    if (this.map) {
      this.map.remove();
      this.map = null;
    }
  }

  private initMap(): void {
    const container = this.mapContainer?.nativeElement;
    if (!container) return;

    // Initialize map
    this.map = L.map(container, {
      center: [this.center.lat, this.center.lng],
      zoom: this.zoom,
      zoomControl: this.interactive,
      dragging: this.interactive,
      scrollWheelZoom: this.interactive,
      doubleClickZoom: this.interactive,
      boxZoom: this.interactive,
      keyboard: this.interactive,
      touchZoom: this.interactive
    });

    // Add tile layer (CartoDB Voyager - free, no API key)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(this.map);

    // Add markers
    this.addMarkers();
  }

  private addMarkers(): void {
    if (!this.map) return;

    this.markersLayer = L.layerGroup().addTo(this.map);

    this.markers.forEach((marker) => {
      const icon = this.createCustomIcon(marker.type || 'landmark', marker.active);
      
      const leafletMarker = L.marker([marker.lat, marker.lng], { icon })
        .addTo(this.markersLayer!);

      // Add popup
      if (marker.title) {
        const popupContent = `
          <div class="map-popup">
            <h4>${marker.title}</h4>
            ${marker.description ? `<p>${marker.description}</p>` : ''}
          </div>
        `;
        leafletMarker.bindPopup(popupContent);
        
        // Open popup for active marker
        if (marker.active) {
          leafletMarker.openPopup();
        }
      }
    });
  }

  private createCustomIcon(type: string, active?: boolean): L.DivIcon {
    const colorMap: { [key: string]: string } = {
      hotel: '#7B3052',
      station: '#3B82F6',
      landmark: '#10B981',
      medical: '#EF4444',
      religious: '#F59E0B'
    };

    const color = colorMap[type] || colorMap['landmark'];
    const size = active ? 40 : 32;

    return L.divIcon({
      className: 'custom-marker',
      html: `
        <div class="marker-pin ${active ? 'marker-active' : ''}" style="background-color: ${color};">
          <span class="marker-inner"></span>
        </div>
      `,
      iconSize: [size, size],
      iconAnchor: [size / 2, size],
      popupAnchor: [0, -size]
    });
  }

  // Public method to focus on a marker
  focusMarker(marker: MapMarker): void {
    if (!this.map) return;
    
    this.map.setView([marker.lat, marker.lng], this.zoom + 1, {
      animate: true,
      duration: 0.5
    });
  }
}