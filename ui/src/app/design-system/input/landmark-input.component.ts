import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

export type LmInputState = 'default' | 'hover' | 'active' | 'error' | 'skeleton';
export type LmInputMode = LmInputState | 'auto';

@Component({
  selector: 'lm-input',
  imports: [CommonModule],
  templateUrl: './landmark-input.component.html',
  styleUrl: './landmark-input.component.scss'
})
export class LandmarkInputComponent {
  @Input() label = 'Label text';
  @Input() placeholder = 'Placeholder text';
  @Input() value = '';
  @Input() state: LmInputMode = 'auto';
  @Input() errorMessage = 'An error message';
  @Input() disabled = false;
  @Input() showLabel = true;

  get isSkeleton(): boolean {
    return this.state === 'skeleton';
  }

  get isError(): boolean {
    return this.state === 'error';
  }

  get inputClasses(): Record<string, boolean> {
    return {
      [`lm-input__field--state-${this.state}`]: this.state !== 'auto',
      'lm-input__field--error': this.isError,
      'lm-input__field--skeleton': this.isSkeleton
    };
  }
}
