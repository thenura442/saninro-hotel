import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { NgClass, NgStyle } from '@angular/common';

export type SkeletonVariant = 'text' | 'heading' | 'image' | 'card' | 'avatar' | 'button';

@Component({
  selector: 'app-skeleton',
  imports: [NgClass, NgStyle],
  templateUrl: './skeleton.component.html',
  styleUrl: './skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkeletonComponent {
  @Input() variant: SkeletonVariant = 'text';
  @Input() width: string = '100%';
  @Input() height: string = '';
  @Input() lines: number = 1;
  @Input() animated: boolean = true;
  @Input() dark: boolean = false;

  get customStyles(): Record<string, string> {
    const styles: Record<string, string> = {};
    
    if (this.width) {
      styles['width'] = this.width;
    }
    
    if (this.height) {
      styles['height'] = this.height;
    }
    
    return styles;
  }

  get lineArray(): number[] {
    return Array(this.lines).fill(0).map((_, i) => i);
  }
}