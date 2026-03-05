import { Component, signal } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface DirectionStep {
  text: string;
}

interface DirectionTab {
  id: string;
  label: string;
  icon: string;
  title: string;
  description: string;
  steps: DirectionStep[];
}

@Component({
  selector: 'app-contact-directions',
  imports: [FadeInDirective],
  templateUrl: './contact-directions.component.html',
  styleUrl: './contact-directions.component.scss'
})
export class ContactDirectionsComponent {
  activeTab = signal<string>('train');

  tabs: DirectionTab[] = [
    {
      id: 'train',
      label: 'By Train',
      icon: 'train',
      title: 'Arriving by Train',
      description: "Ragama Railway Station is on the Main Line, connecting Colombo Fort to Kandy and beyond. We're just 100 meters from the station exit.",
      steps: [
        { text: 'Exit Ragama Railway Station through the main entrance (platform 1 side)' },
        { text: 'Turn left onto Station Road' },
        { text: 'Walk 50 meters and turn right onto Mahabage Road' },
        { text: 'Saninro Hotel is 50 meters ahead on your left (look for the gold signage)' }
      ]
    },
    {
      id: 'car',
      label: 'By Car',
      icon: 'car',
      title: 'Arriving by Car',
      description: 'From Colombo, take the A1 highway (Kandy Road) north. The journey takes approximately 30-40 minutes depending on traffic.',
      steps: [
        { text: 'From Colombo, head north on A1 (Kandy Road)' },
        { text: 'Continue through Wattala and Ja-Ela' },
        { text: 'At Ragama Junction, turn right onto Station Road' },
        { text: 'Continue 200m and turn left onto Mahabage Road' },
        { text: 'Saninro Hotel is on your left. Complimentary parking available.' }
      ]
    },
    {
      id: 'airport',
      label: 'From Airport',
      icon: 'airport',
      title: 'From Bandaranaike Airport (BIA)',
      description: 'The airport is 25km away, approximately 40 minutes by car. We offer complimentary airport pickup for guests staying 2+ nights when booking direct.',
      steps: [
        { text: 'Exit the airport and take the Colombo-Katunayake Expressway (E03)' },
        { text: 'Exit at the Ja-Ela interchange' },
        { text: 'Continue south on A3 for 5km to Ragama Junction' },
        { text: 'Turn left onto Station Road, then left onto Mahabage Road' },
        { text: 'Book direct for complimentary airport transfer!' }
      ]
    },
    {
      id: 'tuktuk',
      label: 'Tuk-Tuk',
      icon: 'tuktuk',
      title: 'By Tuk-Tuk',
      description: "Tuk-tuks are widely available throughout Ragama. Most drivers know Saninro Hotel, but here's what to tell them:",
      steps: [
        { text: 'Tell the driver: "Saninro Hotel, Mahabage Road, near Ragama Station"' },
        { text: 'In Sinhala: "සනින්‍රෝ හෝටලය, මහබාගේ පාර, රාගම ස්ටේෂන් එක ළඟ"' },
        { text: 'From Ragama Station: Rs. 100-150 (we\'re very close!)' },
        { text: 'From Colombo Fort: Rs. 1,500-2,000 (negotiate before starting)' },
        { text: 'Show the driver our Google Maps pin if needed' }
      ]
    }
  ];

  setActiveTab(tabId: string): void {
    this.activeTab.set(tabId);
  }

  isActiveTab(tabId: string): boolean {
    return this.activeTab() === tabId;
  }

  getActiveTabData(): DirectionTab | undefined {
    return this.tabs.find(t => t.id === this.activeTab());
  }

  getIconPath(icon: string): string {
    switch (icon) {
      case 'train':
        return 'M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z M4 22V15';
      case 'car':
        return 'M14 16H9m10 0h3v-3.15a1 1 0 00-.84-.99L16 11l-2.7-3.6a1 1 0 00-.8-.4H5.24a2 2 0 00-1.8 1.1l-.8 1.63A6 6 0 002 12.42V16h2 M6.5 16a2.5 2.5 0 100-5 2.5 2.5 0 000 5z M16.5 16a2.5 2.5 0 100-5 2.5 2.5 0 000 5z';
      case 'airport':
        return 'M5 17H4a2 2 0 01-2-2V5a2 2 0 012-2h16a2 2 0 012 2v10a2 2 0 01-2 2h-1 M12 15l5 6H7l5-6';
      case 'tuktuk':
        return 'M18 18a3 3 0 100-6 3 3 0 000 6z M6 18a3 3 0 100-6 3 3 0 000 6z M10 18h4 M3 18V6a1 1 0 011-1h9l5 6v7';
      default:
        return '';
    }
  }
}