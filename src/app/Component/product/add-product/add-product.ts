import { Component, inject } from '@angular/core';
import { Product } from '../../../_model/products';
import { ProductService } from '../../../_services/product-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-product',
  imports: [CommonModule , FormsModule],
  templateUrl: './add-product.html',
  styleUrl: './add-product.css'
})
export class AddProduct {
  _router=inject(Router)
  _ProductService =inject(ProductService)

  _product:Product={}


  addProduct(){
    this._ProductService.AddProduct(this._product)
    this._router.navigate(["/allProduct"])
  }

}
