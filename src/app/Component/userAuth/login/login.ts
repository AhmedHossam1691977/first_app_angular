 import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {  Router } from '@angular/router';
import { AuthService } from '../../../_services/auth-service';

@Component({
  selector: 'app-login',
  imports: [FormsModule , CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  routes = inject(Router)
  auth = inject(AuthService)

  userData:any={}

  // constructor(public _routes:Route){}
  login(){
    this.auth.login(this.userData)
  }


}
