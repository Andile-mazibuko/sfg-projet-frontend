import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  constructor() { }

  toggleTheme(): void{
    const theme = localStorage.getItem('theme');

    if(theme){
      if(theme == 'dark'){
        document.body.classList.add('dark')
      }
      else{
         document.body.classList.remove('dark')
      }

    }
  }
}

  // toggleTheme(): void{
  //   const theme = localStorage.getItem('theme');
  //   if(theme == 'dark'){
  //     localStorage.setItem('theme', 'light')
  //     document.body.classList.remove('dark')
  //     return
  //   } 
  //   localStorage.setItem('theme', 'dark')
  //   this.themeService.toggleTheme();
  // }
