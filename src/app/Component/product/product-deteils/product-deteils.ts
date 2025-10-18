import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../../../_services/product-service';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../../_model/products';

@Component({
  selector: 'app-product-deteils',
  imports: [],
  templateUrl: './product-deteils.html',
  styleUrl: './product-deteils.css'
})
export class ProductDeteils implements OnInit {

  _productService=inject(ProductService)


  productId!: number;
  product:any


   route=inject(ActivatedRoute)

  ngOnInit(): void {
  
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    console.log('✅ Product ID:', this.productId);

    this.product=this._productService.gitById(this.productId)
    console.log(this.product);
    
  }


}
