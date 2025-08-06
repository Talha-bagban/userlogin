import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Token } from '@angular/compiler';

export const authGuard: CanActivateFn = (route, state) =>  {
  
  const router = inject(Router);
  const logData = localStorage.getItem('logData');
  console.log(logData)

  if (logData) {
    return true; 
  } else {
    router.navigate(['/login']);
    return false;
  }
};
