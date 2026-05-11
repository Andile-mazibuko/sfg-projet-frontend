import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { User } from '../models/user';

export const authGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);

  let user: User | null = null;

  try {
    user = JSON.parse(sessionStorage.getItem('user') || 'null');
  } catch {
    user = null;
  }

  if (user) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};