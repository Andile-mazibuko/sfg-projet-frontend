import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  constructor() { }

  toggleTheme(): void{
    const theme = localStorage.getItem('theme');
    console.log('Theme: ', theme)
    
    if(!theme){
      document.body.classList.toggle('dark');
      localStorage.setItem('theme', 'dark')
      return;
    }

    if(theme == 'dark'){
       document.body.classList.remove('dark');
    }

  }
}
