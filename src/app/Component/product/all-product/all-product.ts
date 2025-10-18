import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../../../_services/product-service';
import { Product } from '../../../_model/products';
import { RouterLink } from "@angular/router";
import { AuthService } from '../../../_services/auth-service';

@Component({
  selector: 'app-all-product',
  imports: [RouterLink],
  templateUrl: './all-product.html',
  styleUrl: './all-product.css'
})
export class AllProduct implements OnInit {
  products:Product[]=[]
 _ProductService=inject(ProductService)
authService=inject(AuthService)
cart:any=[]


ngOnInit(): void {
  this.products=this._ProductService.allProducts()
  console.log(this.products);
  
}


deleteProduct(id:any){
  console.log(id);
  
  this._ProductService.deleteProduct(id)
}

addToCart(id?:number){
  console.log(id);
if(!this.cart.includes(id)){
  this.cart.push(id)
}
localStorage.setItem('cart',JSON.stringify(this.cart))
}


}
