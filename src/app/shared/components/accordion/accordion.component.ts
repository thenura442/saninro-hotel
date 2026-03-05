import { Component, Input, signal, ChangeDetectionStrategy } from '@angular/core';
import { NgClass } from '@angular/common';
import { IconComponent } from '../icon/icon.component';
import { FadeInDirective } from '../../directives/fade-in/fade-in.directive';

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

@Component({
  selector: 'app-accordion',
  imports: [NgClass, IconComponent, FadeInDirective],
  templateUrl: './accordion.component.html',
  styleUrl: './accordion.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AccordionComponent {
  @Input({ required: true }) items!: AccordionItem[];
  @Input() allowMultiple: boolean = false;
  @Input() animated: boolean = true;
  @Input() dark: boolean = false;

  openItems = signal<Set<string>>(new Set());

  toggle(id: string): void {
    const current = new Set(this.openItems());
    
    if (current.has(id)) {
      current.delete(id);
    } else {
      if (!this.allowMultiple) {
        current.clear();
      }
      current.add(id);
    }
    
    this.openItems.set(current);
  }

  isOpen(id: string): boolean {
    return this.openItems().has(id);
  }
}