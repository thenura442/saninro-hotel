import { Component, signal } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';
import { NgClass } from '@angular/common';

interface Location {
  icon: string;
  distance: string;
  name: string;
  detail: string;
  time: string;
}

interface Tier {
  id: number;
  label: string;
  title: string;
  description: string;
  locations: Location[];
}

@Component({
  selector: 'app-junction-tier-map',
  imports: [FadeInDirective, NgClass],
  templateUrl: './junction-tier-map.component.html',
  styleUrl: './junction-tier-map.component.scss'
})
export class JunctionTierMapComponent {
  activeTier = signal<number>(1);

  tiers: Tier[] = [
    {
      id: 1,
      label: 'Tier 1: Walking Distance',
      title: 'Walking Distance Essentials',
      description: 'Everything you need within a short walk from the hotel',
      locations: [
        {
          icon: 'train',
          distance: '100m',
          name: 'Ragama Railway Station',
          detail: 'Main Line Junction with all express trains stopping here. Direct connections across Sri Lanka.',
          time: '2 min walk'
        },
        {
          icon: 'university',
          distance: '200m',
          name: 'Medical Faculty',
          detail: 'University of Kelaniya Medical Faculty. Ideal for students and visiting faculty.',
          time: '3 min walk'
        },
        {
          icon: 'hospital',
          distance: '600m',
          name: 'Ragama General Hospital',
          detail: 'Government teaching hospital with emergency and outpatient services available 24/7.',
          time: '8 min walk'
        },
        {
          icon: 'shrine',
          distance: '2km',
          name: 'Thewatta Basilica',
          detail: 'Basilica of Our Lady of Lanka. Major Catholic pilgrimage site and national shrine.',
          time: '5 min drive'
        }
      ]
    },
    {
      id: 2,
      label: 'Tier 2: Regional Access',
      title: 'Regional Access',
      description: 'Key destinations within 30-45 minutes by train or car',
      locations: [
        {
          icon: 'train',
          distance: '12km',
          name: 'Colombo Fort',
          detail: 'Central Railway Hub and business district. Shopping, banks, and colonial architecture.',
          time: '30 min train'
        },
        {
          icon: 'landmark',
          distance: '14km',
          name: 'Galle Face Green',
          detail: 'Iconic oceanfront promenade. Sunset views, street food, and ocean breeze.',
          time: '35 min'
        },
        {
          icon: 'plane',
          distance: '25km',
          name: 'Bandaranaike Airport',
          detail: "Sri Lanka's main international airport. Easy highway connection from Saninro.",
          time: '40 min drive'
        },
        {
          icon: 'plane',
          distance: '20km',
          name: 'Negombo Beach',
          detail: 'Coastal town with beaches, lagoon, and famous fish market. Near the airport.',
          time: '45 min train'
        }
      ]
    },
    {
      id: 3,
      label: 'Tier 3: Island Explorer',
      title: 'Island Explorer',
      description: 'Major destinations across Sri Lanka, all accessible from Ragama',
      locations: [
        {
          icon: 'mountain',
          distance: '2.5-3h',
          name: 'Kandy',
          detail: 'Temple of the Tooth, Perahera festival, and the cultural capital of Sri Lanka.',
          time: 'Scenic train ride'
        },
        {
          icon: 'mountain',
          distance: '7-8h',
          name: 'Ella',
          detail: 'Hill Country paradise. Nine Arch Bridge, Little Adam\'s Peak, and tea plantations.',
          time: 'World-famous scenic'
        },
        {
          icon: 'circle',
          distance: '3-3.5h',
          name: 'Galle',
          detail: 'UNESCO Dutch Fort, boutique streets, and stunning southern coastal scenery.',
          time: 'Via Coastal Line'
        },
        {
          icon: 'clock',
          distance: '4-5h',
          name: 'Anuradhapura',
          detail: 'Ancient capital with sacred Bo Tree, giant stupas, and UNESCO heritage sites.',
          time: 'Via Northern Line'
        }
      ]
    }
  ];

  ringLabels = ['Walking', 'Regional', 'Island'];

  setTier(tierId: number): void {
    this.activeTier.set(tierId);
  }

  isActiveTier(tierId: number): boolean {
    return this.activeTier() === tierId;
  }

  isRingActive(ringIndex: number): boolean {
    return ringIndex < this.activeTier();
  }

  isRingLabelActive(labelIndex: number): boolean {
    return labelIndex === this.activeTier() - 1;
  }

  getActiveTierData(): Tier | undefined {
    return this.tiers.find(t => t.id === this.activeTier());
  }

  getIconPath(icon: string): string {
    switch (icon) {
      case 'train':
        return 'M4 3h16a2 2 0 012 2v16a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2z M4 9h16';
      case 'university':
        return 'M22 10v6M2 10l10-5 10 5-10 5z M6 12v5c0 2 6 3 6 3s6-1 6-3v-5';
      case 'hospital':
        return 'M3 21h18M9 8h1M9 12h1M9 16h1M14 8h1M14 12h1M14 16h1 M4 4h16a1 1 0 011 1v16H3V5a1 1 0 011-1z';
      case 'shrine':
        return 'M18 2H6a2 2 0 00-2 2v16l8-4 8 4V4a2 2 0 00-2-2z';
      case 'landmark':
        return 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6';
      case 'plane':
        return 'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z';
      case 'mountain':
        return 'M8 3l4 8 5-5 5 15H2L8 3z';
      case 'circle':
        return 'M12 12m-10 0a10 10 0 1020 0 10 10 0 10-20 0';
      case 'clock':
        return 'M12 12m-10 0a10 10 0 1020 0 10 10 0 10-20 0 M12 6v6l4 2';
      default:
        return '';
    }
  }
}