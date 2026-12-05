import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { User } from '../models/user';
import { SharedService } from '../services/shared.service';

export const authGuard: CanActivateFn = () => {

  const router = inject(Router);
  const sharedService = inject(SharedService);

  let user: User | null = null;

  try {
    user = sharedService.getUserFromSession();
  } catch {
    user = null;
  }

  if (user) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};