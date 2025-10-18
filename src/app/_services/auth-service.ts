import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  routes = inject(Router)
  
  isLogin=false


login(userData:any){

  localStorage.setItem("token",JSON.stringify(userData))
    this.routes.navigate(["/allProduct"])
    this.isLogin=true
}
}
