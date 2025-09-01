import { inject } from '@angular/core';
import { Router , CanActivateFn} from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { map, take } from 'rxjs/operators';

export const roleGuard = (requiredRoles: string[]): CanActivateFn => {
  return () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    return authService.user$.pipe(
      take(1),
      map(user => {
        if (user && authService.hasAnyRole(requiredRoles)) {
          return true;
        } else {
          router.navigate(['/dashboard']);
          return false;
        }
      })
    );
  };
};







