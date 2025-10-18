import { Component, inject } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { AuthService } from '../../_services/auth-service';

@Component({
  selector: 'app-nav',
  imports: [RouterLink],
  templateUrl: './nav.html',
  styleUrl: './nav.css'
})
export class Nav   {

  auth = inject(AuthService)
  router =inject(Router)


logOut(){
  localStorage.clear()
  this.auth.isLogin=false
this.router.navigate(["/login"])
}
}
