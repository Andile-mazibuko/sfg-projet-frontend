import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  applyTheme(): void {
    document.body.classList.toggle('dark', localStorage.getItem('theme') === 'dark');
  }

  saveThemeToLocalStorage(theme: 'light' | 'dark'): void {
    localStorage.setItem('theme', theme);
  }

  setTheme(theme: 'light' | 'dark'): void {
    this.saveThemeToLocalStorage(theme);
    this.applyTheme();
  }

  toggleTheme(): 'light' | 'dark' {
    const nextTheme = localStorage.getItem('theme') === 'dark' ? 'light' : 'dark';
    this.setTheme(nextTheme);
    return nextTheme;
  }
}
