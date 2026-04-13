import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserStore } from '../user.store';

export const registrGuardFn: CanActivateFn = () => {
  const userStore = inject(UserStore);
  const router = inject(Router);
  if (!userStore.getIsAuth()) {
    return true;
  }
  return router.createUrlTree(['/home']);
};
