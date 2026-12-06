import { TestBed } from '@angular/core/testing';

import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let service: ThemeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ThemeService);
  });

  afterEach(() => {
    localStorage.removeItem('theme');
    document.body.classList.remove('dark');
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('applies the saved theme and defaults to light', () => {
    document.body.classList.add('dark');

    service.applyTheme();

    expect(document.body.classList.contains('dark')).toBeFalse();

    localStorage.setItem('theme', 'dark');
    service.applyTheme();

    expect(document.body.classList.contains('dark')).toBeTrue();
  });

  it('saves and applies a selected theme', () => {
    service.setTheme('dark');

    expect(localStorage.getItem('theme')).toBe('dark');
    expect(document.body.classList.contains('dark')).toBeTrue();
  });

  it('toggles and saves the next theme, defaulting from light', () => {
    expect(service.toggleTheme()).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');

    expect(service.toggleTheme()).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');
    expect(document.body.classList.contains('dark')).toBeFalse();
  });
});
