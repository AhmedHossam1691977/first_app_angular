import { Component, inject } from '@angular/core';
import { Product } from '../../../_model/products';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../_services/product-service';

@Component({
  selector: 'app-update-product',
  imports: [FormsModule],
  templateUrl: './update-product.html',
  styleUrl: './update-product.css'
})
export class UpdateProduct {
_product:any
route=inject(ActivatedRoute)
routes=inject(Router)
productId!:number
_productService = inject(ProductService)
ngOnInit(): void {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    console.log('✅ Product ID:', this.productId);
    this._product=this._productService.gitById(this.productId)
  }


  updateProduct(){
    console.log(this._product);
    this._productService.updateProduct(this.productId,this._product)
  this.routes.navigate(['allProduct'])
  }

}
