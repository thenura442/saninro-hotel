import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-subtle-divider',
  imports: [NgClass],
  templateUrl: './subtle-divider.component.html',
  styleUrl: './subtle-divider.component.scss'
})
export class SubtleDividerComponent {
  @Input() background: 'dark' | 'light' | 'black' = 'black';
}