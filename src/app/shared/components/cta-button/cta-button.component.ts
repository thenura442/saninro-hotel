import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IconComponent, IconName } from '../icon/icon.component';
import { MagneticDirective } from '../../directives/magnetic/magnetic.directive';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'outline-light' | 'text';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-cta-button',
  standalone: true,
  imports: [NgClass, RouterLink, IconComponent, MagneticDirective],
  templateUrl: './cta-button.component.html',
  styleUrl: './cta-button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CtaButtonComponent {
  @Input() label: string = '';
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: ButtonSize = 'md';
  @Input() href: string = '';
  @Input() routerLink: string | string[] = '';
  @Input() icon: IconName | '' = '';
  @Input() iconPosition: 'left' | 'right' = 'right';
  @Input() disabled: boolean = false;
  @Input() loading: boolean = false;
  @Input() fullWidth: boolean = false;
  @Input() magnetic: boolean = true;
  @Input() ariaLabel: string = '';
  @Input() target: '_blank' | '_self' = '_self';

  @Output() clicked = new EventEmitter<MouseEvent>();

  get isLink(): boolean {
    return !!this.href || !!this.routerLink;
  }

  get isExternal(): boolean {
    return !!this.href && (this.href.startsWith('http') || this.href.startsWith('//'));
  }

  get buttonClasses(): Record<string, boolean> {
    return {
      'cta-button': true,
      [`cta-${this.variant}`]: true,
      [`cta-${this.size}`]: true,
      'cta-full-width': this.fullWidth,
      'cta-disabled': this.disabled,
      'cta-loading': this.loading,
      'cta-icon-left': !!this.icon && this.iconPosition === 'left',
      'cta-icon-right': !!this.icon && this.iconPosition === 'right'
    };
  }

  onClick(event: MouseEvent): void {
    if (this.disabled || this.loading) {
      event.preventDefault();
      return;
    }
    this.clicked.emit(event);
  }
}