import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../../../_services/product-service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnInit {

  _ProductService=inject(ProductService)


  cart:any=[]

  allProductInCart:any=[]
  ngOnInit(): void {
    this.cart=localStorage.getItem('cart')
    console.log(this.cart);
    this.allProductInCart=this._ProductService.cart(JSON.parse(this.cart))
    console.log(this.allProductInCart);
    
  }


}
