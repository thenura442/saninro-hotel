import { Injectable, ErrorHandler, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NotificationService } from '../notification/notification.service';

export interface AppError {
  message: string;
  code?: string;
  stack?: string;
  timestamp: Date;
  context?: Record<string, any>;
}

@Injectable({
  providedIn: 'root'
})
export class ErrorService implements ErrorHandler {
  private isBrowser: boolean;
  private errors: AppError[] = [];
  private maxErrors = 50;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private notificationService: NotificationService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    
    if (this.isBrowser) {
      this.setupGlobalErrorHandlers();
    }
  }

  /**
   * Handle errors (implements ErrorHandler)
   */
  handleError(error: Error): void {
    const appError = this.createAppError(error);
    this.logError(appError);

    // Show user-friendly message
    if (this.isBrowser) {
      this.notificationService.error(
        'Something went wrong. Please try again.'
      );
    }

    // Log to console in development
    console.error('Application Error:', error);
  }

  /**
   * Setup global error handlers
   */
  private setupGlobalErrorHandlers(): void {
    // Unhandled promise rejections
    window.addEventListener('unhandledrejection', (event) => {
      const error = event.reason instanceof Error 
        ? event.reason 
        : new Error(String(event.reason));
      
      this.handleError(error);
    });

    // Global errors
    window.addEventListener('error', (event) => {
      if (event.error) {
        this.handleError(event.error);
      }
    });
  }

  /**
   * Create AppError from Error
   */
  private createAppError(error: Error, context?: Record<string, any>): AppError {
    return {
      message: error.message || 'Unknown error',
      code: (error as any).code,
      stack: error.stack,
      timestamp: new Date(),
      context
    };
  }

  /**
   * Log error
   */
  private logError(error: AppError): void {
    this.errors.unshift(error);
    
    // Keep only recent errors
    if (this.errors.length > this.maxErrors) {
      this.errors = this.errors.slice(0, this.maxErrors);
    }

    // In production, you would send to error tracking service
    // e.g., Sentry, LogRocket, etc.
  }

  /**
   * Report error manually
   */
  report(message: string, context?: Record<string, any>): void {
    const error = new Error(message);
    const appError = this.createAppError(error, context);
    this.logError(appError);
  }

  /**
   * Get recent errors
   */
  getRecentErrors(): AppError[] {
    return [...this.errors];
  }

  /**
   * Clear errors
   */
  clearErrors(): void {
    this.errors = [];
  }

  /**
   * Show error to user
   */
  showError(message: string): void {
    this.notificationService.error(message);
  }

  /**
   * Show success to user
   */
  showSuccess(message: string): void {
    this.notificationService.success(message);
  }

  /**
   * Handle HTTP error
   */
  handleHttpError(error: any): string {
    let message = 'An error occurred. Please try again.';

    if (error.status === 0) {
      message = 'Unable to connect. Please check your internet connection.';
    } else if (error.status === 400) {
      message = error.error?.message || 'Invalid request. Please check your input.';
    } else if (error.status === 401) {
      message = 'Session expired. Please refresh the page.';
    } else if (error.status === 403) {
      message = 'Access denied.';
    } else if (error.status === 404) {
      message = 'Resource not found.';
    } else if (error.status === 429) {
      message = 'Too many requests. Please wait a moment.';
    } else if (error.status >= 500) {
      message = 'Server error. Please try again later.';
    }

    this.report(message, { status: error.status, url: error.url });
    return message;
  }
}