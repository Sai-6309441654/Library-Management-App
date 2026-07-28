import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';

export const authGuard: CanActivateFn = (route,state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  /*if (!authService.isLoggedIn()) {
    router.navigate(['/login']);
    return false;
  }

  const expectedRole = route.data['role'];
  if (expectedRole && authService.getRole() !== expectedRole) {
    router.navigate(['/dashboard']);
    return false;
  }

  return true;*/

  
  // 1. Not logged in -> Redirect to login with returnUrl
  if (!authService.isLoggedIn()) {
    return router.createUrlTree(['/login'], {
      queryParams: { returnUrl: state.url }
    });
  }

  // 2. Wrong role -> Redirect to safe page
  const expectedRole = route.data['role'] as string | undefined;
  if (expectedRole && authService.getRole() !== expectedRole) {
    return router.createUrlTree(['/dashboard']);
  }

  // 3. Authorized
  return true;
};