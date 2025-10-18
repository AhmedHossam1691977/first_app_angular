import { inject } from '@angular/core';
import { CanActivateFn,  Router } from '@angular/router';

export const loginGardGuard: CanActivateFn = (route, state) => {

  let router=inject(Router)
  let token=localStorage.getItem("token")

  if(token !=null) return true
    router.navigate(["/login"])
    
  

  return true;
};
