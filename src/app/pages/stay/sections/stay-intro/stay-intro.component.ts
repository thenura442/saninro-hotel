import { Component, OnInit, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

@Component({
  selector: 'app-stay-intro',
  imports: [FadeInDirective],
  templateUrl: './stay-intro.component.html',
  styleUrl: './stay-intro.component.scss'
})
export class StayIntroComponent implements OnInit {
  isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {}
}