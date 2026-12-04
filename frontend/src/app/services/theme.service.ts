import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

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
