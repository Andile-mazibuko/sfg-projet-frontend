import { Inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { User } from '../models/user';

export const authGuard: CanActivateFn = (route, state) => {
  const router = Inject(Router)
  const user: User = JSON.parse(sessionStorage.getItem('user') || '')

  if(user){
    return true
  }
  else{
    router.navigate(['/login'])
  }
  
  return false;
};
