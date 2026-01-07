import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {

const router = inject(Router);
if(sessionStorage.getItem("token"))
{
  // authorized user
  return true;
}else{
  // not authorized so redirect to login page
  alert("Please login to access this page.");
  router.navigateByUrl('/login');
  return false;
} 
};
