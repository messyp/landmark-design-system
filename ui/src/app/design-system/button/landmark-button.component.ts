import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

export type LmButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'skeleton';
export type LmButtonState = 'default' | 'hover' | 'active' | 'focused' | 'disabled';
export type LmButtonMode = LmButtonState | 'auto';

@Component({
  selector: 'lm-button',
  imports: [CommonModule],
  templateUrl: './landmark-button.component.html',
  styleUrl: './landmark-button.component.scss'
})
export class LandmarkButtonComponent {
  @Input() label = 'Button';
  @Input() variant: LmButtonVariant = 'primary';
  @Input() state: LmButtonMode = 'auto';
  @Input() disabled = false;

  get isDisabled(): boolean {
    return this.disabled || this.state === 'disabled' || this.variant === 'skeleton';
  }

  get showLabel(): boolean {
    return this.variant !== 'skeleton';
  }

  get buttonClasses(): Record<string, boolean> {
    return {
      [`lm-button--${this.variant}`]: true,
      [`lm-button--state-${this.state}`]: this.state !== 'auto',
      'lm-button--disabled': this.isDisabled,
      'lm-button--focused': this.state === 'focused'
    };
  }
}
