import { Component } from '@angular/core';
import {
  LandmarkButtonComponent,
  LmButtonState,
  LmButtonVariant
} from './design-system/button/landmark-button.component';
import { LandmarkInputComponent, LmInputState } from './design-system/input/landmark-input.component';

@Component({
  selector: 'app-root',
  imports: [LandmarkButtonComponent, LandmarkInputComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly states: LmButtonState[] = ['default', 'hover', 'active', 'disabled', 'focused'];

  protected readonly variantRows: { label: string; variant: LmButtonVariant }[] = [
    { label: 'Primary', variant: 'primary' },
    { label: 'Secondary', variant: 'secondary' },
    { label: 'Tertiary', variant: 'tertiary' }
  ];

  protected readonly interactiveVariants: { label: string; variant: LmButtonVariant }[] = [
    { label: 'Primary', variant: 'primary' },
    { label: 'Secondary', variant: 'secondary' },
    { label: 'Tertiary', variant: 'tertiary' }
  ];

  protected readonly inputStates: LmInputState[] = ['default', 'hover', 'active', 'error', 'skeleton'];
}
