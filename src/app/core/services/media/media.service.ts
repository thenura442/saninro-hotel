import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../../../environments/environment';

export interface ImageOptions {
  width?: number;
  height?: number;
  quality?: number;
  format?: 'auto' | 'webp' | 'avif' | 'jpg' | 'png';
  crop?: 'fill' | 'fit' | 'scale' | 'thumb';
  gravity?: 'auto' | 'face' | 'center';
}

export interface ResponsiveImage {
  src: string;
  srcset: string;
  sizes: string;
  placeholder?: string;
}

@Injectable({
  providedIn: 'root'
})
export class MediaService {
  private isBrowser: boolean;
  private cdnUrl = environment.cdnUrl;
  private cloudName = environment.cloudinaryCloudName;

  // Standard breakpoints for responsive images
  private readonly BREAKPOINTS = [375, 640, 768, 1024, 1280, 1536, 1920];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  /**
   * Get optimized Cloudinary URL
   */
  getImageUrl(imagePath: string, options: ImageOptions = {}): string {
    if (!this.cdnUrl || !imagePath) {
      return imagePath;
    }

    // If already a full URL, return as is
    if (imagePath.startsWith('http')) {
      return imagePath;
    }

    const {
      width,
      height,
      quality = 'auto',
      format = 'auto',
      crop = 'fill',
      gravity = 'auto'
    } = options;

    const transforms: string[] = [];

    if (width) transforms.push(`w_${width}`);
    if (height) transforms.push(`h_${height}`);
    if (crop) transforms.push(`c_${crop}`);
    if (gravity) transforms.push(`g_${gravity}`);
    transforms.push(`q_${quality}`);
    transforms.push(`f_${format}`);

    const transformString = transforms.join(',');

    return `${this.cdnUrl}/image/upload/${transformString}/${imagePath}`;
  }

  /**
   * Generate responsive image with srcset
   */
  getResponsiveImage(
    imagePath: string,
    options: {
      sizes?: string;
      widths?: number[];
      aspectRatio?: number;
      placeholder?: boolean;
    } = {}
  ): ResponsiveImage {
    const {
      sizes = '100vw',
      widths = this.BREAKPOINTS,
      aspectRatio,
      placeholder = true
    } = options;

    // Generate srcset
    const srcset = widths
      .map((width) => {
        const height = aspectRatio ? Math.round(width / aspectRatio) : undefined;
        const url = this.getImageUrl(imagePath, { width, height });
        return `${url} ${width}w`;
      })
      .join(', ');

    // Default src (medium size)
    const defaultWidth = 1024;
    const defaultHeight = aspectRatio ? Math.round(defaultWidth / aspectRatio) : undefined;
    const src = this.getImageUrl(imagePath, { width: defaultWidth, height: defaultHeight });

    // Low quality placeholder
    const placeholderUrl = placeholder
      ? this.getImageUrl(imagePath, { width: 20, quality: 10, format: 'webp' })
      : undefined;

    return {
      src,
      srcset,
      sizes,
      placeholder: placeholderUrl
    };
  }

  /**
   * Get video URL (Cloudflare Stream / Bunny)
   */
  getVideoUrl(videoId: string): string {
    // Placeholder - implement based on chosen video CDN
    return videoId;
  }

  /**
   * Preload critical image
   */
  preloadImage(imagePath: string, options: ImageOptions = {}): void {
    if (!this.isBrowser) return;

    const url = this.getImageUrl(imagePath, options);
    
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = url;
    
    document.head.appendChild(link);
  }

  /**
   * Load image and return promise
   */
  loadImage(src: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      if (!this.isBrowser) {
        reject(new Error('Not in browser'));
        return;
      }

      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  /**
   * Check if WebP is supported
   */
  supportsWebP(): boolean {
    if (!this.isBrowser) return true; // Assume support for SSR

    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    
    return canvas.toDataURL('image/webp').startsWith('data:image/webp');
  }

  /**
   * Check if AVIF is supported
   */
  async supportsAvif(): Promise<boolean> {
    if (!this.isBrowser) return true;

    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKBzgABc0WRkKBgMYDSgCA';
    });
  }
}