import { 
  Component, 
  Input, 
  Output, 
  EventEmitter, 
  forwardRef,
  ChangeDetectionStrategy 
} from '@angular/core';
import { NgClass } from '@angular/common';
import { 
  ControlValueAccessor, 
  NG_VALUE_ACCESSOR,
  FormsModule 
} from '@angular/forms';
import { IconComponent, IconName } from '../icon/icon.component';

export type FormFieldType = 'text' | 'email' | 'tel' | 'number' | 'password' | 'textarea' | 'select' | 'date';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

@Component({
  selector: 'app-form-field',
  imports: [NgClass, FormsModule, IconComponent],
  templateUrl: './form-field.component.html',
  styleUrl: './form-field.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FormFieldComponent),
      multi: true
    }
  ]
})
export class FormFieldComponent implements ControlValueAccessor {
  @Input() label: string = '';
  @Input() placeholder: string = '';
  @Input() type: FormFieldType = 'text';
  @Input() id: string = '';
  @Input() name: string = '';
  @Input() required: boolean = false;
  @Input() disabled: boolean = false;
  @Input() readonly: boolean = false;
  @Input() error: string = '';
  @Input() hint: string = '';
  @Input() icon: IconName | '' = '';
  @Input() options: SelectOption[] = [];
  @Input() rows: number = 4;
  @Input() min: string | number = '';
  @Input() max: string | number = '';
  @Input() dark: boolean = false;

  @Output() valueChange = new EventEmitter<string>();
  @Output() blurred = new EventEmitter<void>();

  value: string = '';
  touched = false;

  // ControlValueAccessor
  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: string): void {
    this.value = value || '';
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
    this.value = target.value;
    this.onChange(this.value);
    this.valueChange.emit(this.value);
  }

  onBlur(): void {
    this.touched = true;
    this.onTouched();
    this.blurred.emit();
  }

  get inputId(): string {
    return this.id || this.name || `field-${Math.random().toString(36).substr(2, 9)}`;
  }

  get hasError(): boolean {
    return !!(this.error && this.touched);
  }
}