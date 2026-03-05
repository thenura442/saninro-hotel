import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type NotificationType = 'success' | 'error' | 'info' | 'warning';

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
  duration?: number;
  dismissible?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notifications = new BehaviorSubject<Notification[]>([]);
  
  notifications$: Observable<Notification[]> = this.notifications.asObservable();

  private defaultDuration = 5000;

  /**
   * Show success notification
   */
  success(message: string, duration?: number): void {
    this.show({
      type: 'success',
      message,
      duration
    });
  }

  /**
   * Show error notification
   */
  error(message: string, duration?: number): void {
    this.show({
      type: 'error',
      message,
      duration: duration || 8000 // Longer duration for errors
    });
  }

  /**
   * Show info notification
   */
  info(message: string, duration?: number): void {
    this.show({
      type: 'info',
      message,
      duration
    });
  }

  /**
   * Show warning notification
   */
  warning(message: string, duration?: number): void {
    this.show({
      type: 'warning',
      message,
      duration
    });
  }

  /**
   * Show notification
   */
  show(config: Omit<Notification, 'id'>): void {
    const notification: Notification = {
      id: this.generateId(),
      type: config.type,
      message: config.message,
      duration: config.duration ?? this.defaultDuration,
      dismissible: config.dismissible ?? true
    };

    const current = this.notifications.value;
    this.notifications.next([...current, notification]);

    // Auto dismiss
    if (notification.duration && notification.duration > 0) {
      setTimeout(() => {
        this.dismiss(notification.id);
      }, notification.duration);
    }
  }

  /**
   * Dismiss notification
   */
  dismiss(id: string): void {
    const current = this.notifications.value;
    this.notifications.next(current.filter((n) => n.id !== id));
  }

  /**
   * Dismiss all notifications
   */
  dismissAll(): void {
    this.notifications.next([]);
  }

  /**
   * Generate unique ID
   */
  private generateId(): string {
    return `notification-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}