import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserStore } from '../user.store';

export const authGuardFn: CanActivateFn = (_route, state) => {
  const userStore = inject(UserStore);
  const router = inject(Router);
  if (userStore.getIsAuth()) {
    return true;
  }
  return router.createUrlTree(['/registration'], {
    queryParams: { returnUrl: state.url },
  });
};
