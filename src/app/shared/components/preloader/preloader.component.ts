import { Component, OnInit, PLATFORM_ID, Inject, Output, EventEmitter } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';
import { PreloaderService } from '../../../core/services/preloader/preloader.service';

@Component({
  selector: 'app-preloader',
  imports: [],
  templateUrl: './preloader.component.html',
  styleUrl: './preloader.component.scss'
})
export class PreloaderComponent implements OnInit {
  @Output() complete = new EventEmitter<void>();

  private isBrowser: boolean;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private preloaderService: PreloaderService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (!this.isBrowser) {
      this.complete.emit();
      return;
    }

    if (this.preloaderService.getIsFirstLoad()) {
      // Small delay to ensure DOM is ready
      setTimeout(() => {
        this.playPreloader();
      }, 100);
    } else {
      this.skipPreloader();
    }
  }

  private skipPreloader(): void {
    const preloader = document.getElementById('preloader');
    const panelLeft = document.getElementById('panelLeft');
    const panelRight = document.getElementById('panelRight');
    const siteWrapper = document.getElementById('siteWrapper');

    if (preloader) gsap.set(preloader, { display: 'none' });
    if (panelLeft) gsap.set(panelLeft, { display: 'none' });
    if (panelRight) gsap.set(panelRight, { display: 'none' });
    if (siteWrapper) gsap.set(siteWrapper, { opacity: 1, visibility: 'visible' });
    
    this.complete.emit();
  }

  playPreloader(): void {
    const preloader = document.getElementById('preloader');
    const panelLeft = document.getElementById('panelLeft');
    const panelRight = document.getElementById('panelRight');
    const progressBar = document.getElementById('progressBar');
    const preloaderCounter = document.getElementById('preloaderCounter');
    const siteWrapper = document.getElementById('siteWrapper');

    // Check all required elements exist
    if (!preloader || !panelLeft || !panelRight || !progressBar || !preloaderCounter) {
      console.warn('Preloader: Missing required elements');
      this.skipPreloader();
      return;
    }

    // Prevent scroll during preloader
    document.body.classList.add('preloader-active');

    // Set initial states
    gsap.set(preloader, { display: 'flex', opacity: 1 });
    gsap.set([panelLeft, panelRight], { display: 'block', xPercent: 0 });
    gsap.set('.preloader-logo', { y: '100%' });
    gsap.set('.preloader-tagline', { opacity: 0, y: 20 });
    gsap.set(progressBar, { width: '0%' });
    gsap.set(preloaderCounter, { opacity: 1 });
    
    if (siteWrapper) {
      gsap.set(siteWrapper, { opacity: 0, visibility: 'hidden' });
    }

    // Start preloader service
    this.preloaderService.start();

    // Counter animation with progress tracking
    const count = { val: 0 };
    gsap.to(count, {
      val: 100,
      duration: 2.5,
      ease: 'power2.inOut',
      onUpdate: () => {
        const progress = Math.round(count.val);
        if (preloaderCounter) {
          preloaderCounter.textContent = progress + '%';
        }
        this.preloaderService.setProgress(progress);
      }
    });

    // Main preloader timeline
    const tl = gsap.timeline();

    tl
      // Logo slides up
      .to('.preloader-logo', {
        y: '0%',
        duration: 1,
        ease: 'power3.out'
      }, 0.3)
      // Tagline fades in
      .to('.preloader-tagline', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out'
      }, 0.8)
      // Progress bar fills
      .to(progressBar, {
        width: '100%',
        duration: 2,
        ease: 'power2.inOut'
      }, 0.5)
      // Brief pause
      .to({}, { duration: 0.4 })
      // Fade out preloader content
      .to('.preloader-content', {
        opacity: 0,
        y: -30,
        duration: 0.5,
        ease: 'power2.in'
      })
      // Fade out counter
      .to(preloaderCounter, {
        opacity: 0,
        duration: 0.3
      }, '<')
      // Hide main preloader
      .to(preloader, {
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
          gsap.set(preloader, { display: 'none' });
        }
      })
      // Make site visible
      .add(() => {
        if (siteWrapper) {
          gsap.set(siteWrapper, { opacity: 1, visibility: 'visible' });
        }
      })
      // Split panels reveal
      .to(panelLeft, {
        xPercent: -100,
        duration: 1,
        ease: 'power4.inOut'
      }, '<')
      .to(panelRight, {
        xPercent: 100,
        duration: 1,
        ease: 'power4.inOut',
        onComplete: () => {
          gsap.set([panelLeft, panelRight], { display: 'none' });
          document.body.classList.remove('preloader-active');
          this.preloaderService.completeFirstLoad();
          this.complete.emit();
        }
      }, '<');
  }
}