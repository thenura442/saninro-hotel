import { Injectable } from '@angular/core';

export interface ValidationRule {
  validate: (value: any) => boolean;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

@Injectable({
  providedIn: 'root'
})
export class FormValidationService {

  // Common validation patterns
  private patterns = {
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    phone: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
    url: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
    postalCode: /^[0-9]{5}(-[0-9]{4})?$/,
    creditCard: /^[0-9]{13,19}$/,
    alphanumeric: /^[a-zA-Z0-9]+$/,
    alphabetic: /^[a-zA-Z\s]+$/
  };

  // Predefined validation rules
  required(message: string = 'This field is required'): ValidationRule {
    return {
      validate: (value: any) => {
        if (value === null || value === undefined) return false;
        if (typeof value === 'string') return value.trim().length > 0;
        if (Array.isArray(value)) return value.length > 0;
        return true;
      },
      message
    };
  }

  email(message: string = 'Please enter a valid email address'): ValidationRule {
    return {
      validate: (value: string) => !value || this.patterns.email.test(value),
      message
    };
  }

  phone(message: string = 'Please enter a valid phone number'): ValidationRule {
    return {
      validate: (value: string) => !value || this.patterns.phone.test(value.replace(/\s/g, '')),
      message
    };
  }

  minLength(min: number, message?: string): ValidationRule {
    return {
      validate: (value: string) => !value || value.length >= min,
      message: message || `Must be at least ${min} characters`
    };
  }

  maxLength(max: number, message?: string): ValidationRule {
    return {
      validate: (value: string) => !value || value.length <= max,
      message: message || `Must be no more than ${max} characters`
    };
  }

  min(minValue: number, message?: string): ValidationRule {
    return {
      validate: (value: number) => value === null || value === undefined || value >= minValue,
      message: message || `Must be at least ${minValue}`
    };
  }

  max(maxValue: number, message?: string): ValidationRule {
    return {
      validate: (value: number) => value === null || value === undefined || value <= maxValue,
      message: message || `Must be no more than ${maxValue}`
    };
  }

  pattern(regex: RegExp, message: string): ValidationRule {
    return {
      validate: (value: string) => !value || regex.test(value),
      message
    };
  }

  url(message: string = 'Please enter a valid URL'): ValidationRule {
    return {
      validate: (value: string) => !value || this.patterns.url.test(value),
      message
    };
  }

  match(matchValue: any, message: string = 'Values do not match'): ValidationRule {
    return {
      validate: (value: any) => value === matchValue,
      message
    };
  }

  // Validate a single field with multiple rules
  validateField(value: any, rules: ValidationRule[]): ValidationResult {
    const errors: string[] = [];

    for (const rule of rules) {
      if (!rule.validate(value)) {
        errors.push(rule.message);
      }
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Validate entire form
  validateForm(formData: Record<string, any>, formRules: Record<string, ValidationRule[]>): Record<string, ValidationResult> {
    const results: Record<string, ValidationResult> = {};

    for (const [field, rules] of Object.entries(formRules)) {
      results[field] = this.validateField(formData[field], rules);
    }

    return results;
  }

  // Check if form is valid
  isFormValid(validationResults: Record<string, ValidationResult>): boolean {
    return Object.values(validationResults).every(result => result.isValid);
  }

  // Get all form errors as a flat array
  getFormErrors(validationResults: Record<string, ValidationResult>): string[] {
    const errors: string[] = [];

    for (const result of Object.values(validationResults)) {
      errors.push(...result.errors);
    }

    return errors;
  }

  // Sanitize input
  sanitize(value: string): string {
    if (!value) return '';
    
    return value
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .trim();
  }
}