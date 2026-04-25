import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  constructor() { }

  toogleTheme(): void{
    const theme = localStorage.getItem('theme');

    if(!theme){
      document.body.classList.toggle('dark');
      localStorage.setItem('theme', 'dark')
      return;
    }
  }
}
