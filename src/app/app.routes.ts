import { Routes } from '@angular/router';
import { AllProduct } from './Component/product/all-product/all-product';
import { AddProduct } from './Component/product/add-product/add-product';
import { UpdateProduct } from './Component/product/update-product/update-product';
import { Login } from './Component/userAuth/login/login';
import { SignUp } from './Component/userAuth/sign-up/sign-up';
import { loginGardGuard } from './auth/login-gard-guard';
import { ProductDeteils } from './Component/product/product-deteils/product-deteils';
import { Cart } from './Component/product/cart/cart';


export const routes: Routes = [

   {path:"allProduct",component:AllProduct , title:"All Product"},
   {path:"addProduct",component:AddProduct , title:"add Product" ,canActivate:[loginGardGuard]},
   {path:"updateProduct/:id",component:UpdateProduct , title:"update Product" , canActivate:[loginGardGuard]},
   {path:"productsDetails/:id",component:ProductDeteils , title:"update Product" , canActivate:[loginGardGuard]},
   {path:"cart",component:Cart , title:" cart" , canActivate:[loginGardGuard]},

   {path:"login",component:Login,title:"login"},
   {path:"signUp",component:SignUp,title:"signUp"},


   {path:"**",redirectTo:"/allProduct"}

   


   
 
];
