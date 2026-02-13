import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LandmarkButtonComponent } from './landmark-button.component';

describe('LandmarkButtonComponent', () => {
  let fixture: ComponentFixture<LandmarkButtonComponent>;
  let component: LandmarkButtonComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandmarkButtonComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(LandmarkButtonComponent);
    component = fixture.componentInstance;
  });

  it('renders label text', () => {
    fixture.componentRef.setInput('label', 'Continue');
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.textContent?.trim()).toBe('Continue');
  });

  it('applies variant and state classes', () => {
    fixture.componentRef.setInput('variant', 'secondary');
    fixture.componentRef.setInput('state', 'active');
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.classList.contains('lm-button--secondary')).toBe(true);
    expect(button.classList.contains('lm-button--state-active')).toBe(true);
  });

  it('disables button when disabled input is true', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.disabled).toBe(true);
  });

  it('treats skeleton as disabled and hides label', () => {
    fixture.componentRef.setInput('variant', 'skeleton');
    fixture.componentRef.setInput('label', 'Button');
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    expect(button.textContent?.trim()).toBe('');
    expect(button.classList.contains('lm-button--skeleton')).toBe(true);
  });
});
