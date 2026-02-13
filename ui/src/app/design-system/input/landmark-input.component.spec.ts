import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LandmarkInputComponent } from './landmark-input.component';

describe('LandmarkInputComponent', () => {
  let fixture: ComponentFixture<LandmarkInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandmarkInputComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(LandmarkInputComponent);
  });

  it('renders label and placeholder', () => {
    fixture.componentRef.setInput('label', 'Email');
    fixture.componentRef.setInput('placeholder', 'Enter email');
    fixture.detectChanges();

    const label = fixture.nativeElement.querySelector('.lm-input__label') as HTMLElement;
    const input = fixture.nativeElement.querySelector('.lm-input__field') as HTMLInputElement;
    expect(label.textContent?.trim()).toBe('Email');
    expect(input.placeholder).toBe('Enter email');
  });

  it('shows error row when state is error', () => {
    fixture.componentRef.setInput('state', 'error');
    fixture.componentRef.setInput('errorMessage', 'Required');
    fixture.detectChanges();

    const error = fixture.nativeElement.querySelector('.lm-input__error') as HTMLElement;
    const input = fixture.nativeElement.querySelector('.lm-input__field') as HTMLInputElement;
    expect(error.textContent).toContain('Required');
    expect(input.classList.contains('lm-input__field--error')).toBe(true);
  });

  it('renders skeleton blocks when state is skeleton', () => {
    fixture.componentRef.setInput('state', 'skeleton');
    fixture.detectChanges();

    const labelSkeleton = fixture.nativeElement.querySelector('.lm-input__label-skeleton');
    const fieldSkeleton = fixture.nativeElement.querySelector('.lm-input__field-skeleton');
    const input = fixture.nativeElement.querySelector('.lm-input__field');

    expect(labelSkeleton).toBeTruthy();
    expect(fieldSkeleton).toBeTruthy();
    expect(input).toBeFalsy();
  });
});
