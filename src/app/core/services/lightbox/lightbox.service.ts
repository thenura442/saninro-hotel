import { Injectable, signal } from '@angular/core';

export interface LightboxImage {
  src: string;
  alt?: string;
  caption?: string;
}

@Injectable({
  providedIn: 'root'
})
export class LightboxService {
  private isOpenSignal = signal<boolean>(false);
  private imagesSignal = signal<LightboxImage[]>([]);
  private currentIndexSignal = signal<number>(0);

  isOpen = this.isOpenSignal.asReadonly();
  images = this.imagesSignal.asReadonly();
  currentIndex = this.currentIndexSignal.asReadonly();

  get currentImage(): LightboxImage | null {
    const imgs = this.imagesSignal();
    const idx = this.currentIndexSignal();
    return imgs[idx] || null;
  }

  open(images: LightboxImage[], startIndex: number = 0): void {
    this.imagesSignal.set(images);
    this.currentIndexSignal.set(startIndex);
    this.isOpenSignal.set(true);
    document.body.style.overflow = 'hidden';
  }

  close(): void {
    this.isOpenSignal.set(false);
    document.body.style.overflow = '';
  }

  next(): void {
    const images = this.imagesSignal();
    const currentIdx = this.currentIndexSignal();
    
    if (currentIdx < images.length - 1) {
      this.currentIndexSignal.set(currentIdx + 1);
    } else {
      this.currentIndexSignal.set(0); // Loop to first
    }
  }

  previous(): void {
    const images = this.imagesSignal();
    const currentIdx = this.currentIndexSignal();
    
    if (currentIdx > 0) {
      this.currentIndexSignal.set(currentIdx - 1);
    } else {
      this.currentIndexSignal.set(images.length - 1); // Loop to last
    }
  }

  goTo(index: number): void {
    const images = this.imagesSignal();
    if (index >= 0 && index < images.length) {
      this.currentIndexSignal.set(index);
    }
  }
}