import { Component, signal } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface MenuItem {
  name: string;
  description: string;
  price: string;
}

interface MenuCategory {
  id: string;
  label: string;
  items: MenuItem[];
}

@Component({
  selector: 'app-taste-menu-section',
  imports: [FadeInDirective],
  templateUrl: './taste-menu-section.component.html',
  styleUrl: './taste-menu-section.component.scss'
})
export class TasteMenuSectionComponent {
  activeTab = signal<string>('starters');

  categories: MenuCategory[] = [
    {
      id: 'starters',
      label: 'Starters',
      items: [
        { name: 'Devilled Prawns', description: 'Spicy Sri Lankan style prawns with capsicum and onions', price: 'Rs. 1,450' },
        { name: 'Crispy Calamari', description: 'Golden fried squid rings with garlic aioli', price: 'Rs. 1,200' },
        { name: 'Mutton Rolls', description: 'Traditional Sri Lankan rolls with spiced mutton filling', price: 'Rs. 450' },
        { name: 'Loaded Nachos', description: 'Tortilla chips, cheese, jalapeños, sour cream, guacamole', price: 'Rs. 950' }
      ]
    },
    {
      id: 'mains',
      label: 'Mains',
      items: [
        { name: 'Grilled Lobster', description: 'Whole lobster with garlic butter and seasonal vegetables', price: 'Rs. 4,500' },
        { name: 'Pepper Crab', description: 'Sri Lankan mud crab in black pepper sauce', price: 'Rs. 3,800' },
        { name: 'Lamb Shank', description: 'Slow-cooked lamb with mashed potatoes and gravy', price: 'Rs. 2,950' },
        { name: 'Cloud 7 Rice & Curry', description: 'Traditional spread with 8 curries and papadam', price: 'Rs. 1,650' }
      ]
    },
    {
      id: 'desserts',
      label: 'Desserts',
      items: [
        { name: 'Watalappan', description: 'Traditional coconut custard with jaggery', price: 'Rs. 650' },
        { name: 'Chocolate Lava Cake', description: 'Warm chocolate cake with molten center and ice cream', price: 'Rs. 850' },
        { name: 'Coconut Panna Cotta', description: 'Creamy coconut dessert with passion fruit coulis', price: 'Rs. 750' },
        { name: 'Ice Cream Selection', description: 'Three scoops of artisan ice cream', price: 'Rs. 550' }
      ]
    },
    {
      id: 'cocktails',
      label: 'Cocktails',
      items: [
        { name: 'Cloud 7 Sunset', description: 'Signature cocktail - rum, passion fruit, lime, sunset gradient', price: 'Rs. 1,250' },
        { name: 'Arrack Sour', description: 'Ceylon arrack, lime, sugar, egg white foam', price: 'Rs. 1,100' },
        { name: 'Spiced Espresso Martini', description: 'Vodka, espresso, cinnamon, cardamom', price: 'Rs. 1,350' },
        { name: 'Tropical Mojito', description: 'White rum, mint, lime, king coconut water', price: 'Rs. 1,150' }
      ]
    },
    {
      id: 'mocktails',
      label: 'Mocktails',
      items: [
        { name: 'Virgin Sunset', description: 'Passion fruit, mango, orange, grenadine layers', price: 'Rs. 650' },
        { name: 'King Coconut Fizz', description: 'Fresh king coconut, lime, mint, soda', price: 'Rs. 550' },
        { name: 'Ginger Spice', description: 'Fresh ginger, honey, lime, Ceylon cinnamon', price: 'Rs. 500' },
        { name: 'Berry Bliss', description: 'Mixed berries, vanilla, cream soda', price: 'Rs. 600' }
      ]
    }
  ];

  setActiveTab(tabId: string): void {
    this.activeTab.set(tabId);
  }

  isActiveTab(tabId: string): boolean {
    return this.activeTab() === tabId;
  }

  getActiveCategory(): MenuCategory | undefined {
    return this.categories.find(cat => cat.id === this.activeTab());
  }
}