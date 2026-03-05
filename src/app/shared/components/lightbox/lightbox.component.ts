import { Component, OnInit, OnDestroy, PLATFORM_ID, Inject, HostListener } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { LightboxService, LightboxImage } from '../../../core/services/lightbox/lightbox.service';
import { gsap } from 'gsap';

@Component({
  selector: 'app-lightbox',
  imports: [],
  templateUrl: './lightbox.component.html',
  styleUrl: './lightbox.component.scss'
})
export class LightboxComponent implements OnInit, OnDestroy {
  private isBrowser: boolean;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    public lightboxService: LightboxService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {}

  ngOnDestroy(): void {
    if (this.lightboxService.isOpen()) {
      this.lightboxService.close();
    }
  }

  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (!this.lightboxService.isOpen()) return;

    switch (event.key) {
      case 'Escape':
        this.close();
        break;
      case 'ArrowRight':
        this.next();
        break;
      case 'ArrowLeft':
        this.previous();
        break;
    }
  }

  close(): void {
    if (this.isBrowser) {
      gsap.to('.lightbox-overlay', {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in',
        onComplete: () => this.lightboxService.close()
      });
    } else {
      this.lightboxService.close();
    }
  }

  next(): void {
    this.animateTransition(() => this.lightboxService.next());
  }

  previous(): void {
    this.animateTransition(() => this.lightboxService.previous());
  }

  goTo(index: number): void {
    if (index !== this.lightboxService.currentIndex()) {
      this.animateTransition(() => this.lightboxService.goTo(index));
    }
  }

  private animateTransition(callback: () => void): void {
    if (this.isBrowser) {
      gsap.to('.lightbox-image', {
        opacity: 0,
        scale: 0.95,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => {
          callback();
          gsap.fromTo('.lightbox-image',
            { opacity: 0, scale: 1.05 },
            { opacity: 1, scale: 1, duration: 0.3, ease: 'power2.out' }
          );
        }
      });
    } else {
      callback();
    }
  }

  onOverlayClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('lightbox-overlay')) {
      this.close();
    }
  }

  getCurrentImage(): LightboxImage | null {
    return this.lightboxService.currentImage;
  }
}