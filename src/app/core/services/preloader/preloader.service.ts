import { Injectable, PLATFORM_ID, Inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class PreloaderService {
  private isBrowser: boolean;
  private readonly STORAGE_KEY = 'saninro_preloader_shown';

  // Signals for reactive state
  private isLoadingSignal = signal<boolean>(true);
  private isFirstLoadSignal = signal<boolean>(true);
  private progressSignal = signal<number>(0);

  // Public readonly signals
  isLoading = this.isLoadingSignal.asReadonly();
  isFirstLoad = this.isFirstLoadSignal.asReadonly();
  progress = this.progressSignal.asReadonly();

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    
    if (this.isBrowser) {
      this.checkSessionStorage();
    }
  }

  /**
   * Check if preloader was already shown in this session
   */
  private checkSessionStorage(): void {
    try {
      const shown = sessionStorage.getItem(this.STORAGE_KEY);
      if (shown === 'true') {
        this.isFirstLoadSignal.set(false);
        this.isLoadingSignal.set(false);
        this.progressSignal.set(100);
      }
    } catch (e) {
      // Session storage not available
    }
  }

  /**
   * Mark preloader as shown in session storage
   */
  private markAsShown(): void {
    if (this.isBrowser) {
      try {
        sessionStorage.setItem(this.STORAGE_KEY, 'true');
      } catch (e) {
        // Session storage not available
      }
    }
  }

  /**
   * Start preloader
   */
  start(): void {
    if (!this.isFirstLoadSignal()) return;

    this.isLoadingSignal.set(true);
    this.progressSignal.set(0);
  }

  /**
   * Update progress (0-100)
   */
  setProgress(value: number): void {
    this.progressSignal.set(Math.min(100, Math.max(0, value)));
  }

  /**
   * Set loading state
   */
  setLoading(value: boolean): void {
    this.isLoadingSignal.set(value);
  }

  /**
   * Complete the preloader
   */
  complete(): void {
    this.progressSignal.set(100);
    this.isLoadingSignal.set(false);
    this.markAsShown();
  }

  /**
   * Complete first load (used after preloader animation)
   */
  completeFirstLoad(): void {
    this.isFirstLoadSignal.set(false);
    this.isLoadingSignal.set(false);
    this.progressSignal.set(100);
    this.markAsShown();
  }

  /**
   * Force show preloader (for testing/demo)
   */
  forceShow(): void {
    if (this.isBrowser) {
      try {
        sessionStorage.removeItem(this.STORAGE_KEY);
      } catch (e) {
        // Session storage not available
      }
    }
    this.isFirstLoadSignal.set(true);
    this.isLoadingSignal.set(true);
    this.progressSignal.set(0);
  }

  /**
   * Get current progress value
   */
  getProgress(): number {
    return this.progressSignal();
  }

  /**
   * Check if currently loading
   */
  getIsLoading(): boolean {
    return this.isLoadingSignal();
  }

  /**
   * Check if this is the first load
   */
  getIsFirstLoad(): boolean {
    return this.isFirstLoadSignal();
  }
}