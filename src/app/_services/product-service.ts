import { Injectable } from '@angular/core';
import { Product } from '../_model/products';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  

  products:Product[]=[
  {
    "id": 1,
    "title": "Wireless Bluetooth Headphones",
    "price": 79.99,
    "discount": 15,
    "description": "High-quality over-ear wireless headphones with noise cancellation and 20-hour battery life.",
    "category": "Electronics",
    "image": "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRyrTjriysksv7Jxxl2sQwEfHytp6uIM4_zNM17lsf1u6K76vvPD4jP_q4nSfIBLu16v5gTYZOTWiwyWsUxp8ta4AGjmOW5hNR6iRij6XEa9KXby1XqT4KpCH7NdsVZOG3aFoTytMU&usqp=CAc",
    "images": [
      "https://example.com/images/headphones-1.jpg",
      "https://example.com/images/headphones-2.jpg",
      "https://example.com/images/headphones-3.jpg"
    ],
    "rating": 5
  },
  {
    "id": 2,
    "title": "Smart Watch Series 6",
    "price": 249.99,
    "discount": 10,
    "description": "A stylish smartwatch with fitness tracking, heart rate monitoring, and customizable watch faces.",
    "category": "Wearables",
    "image": "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTWg5YZlUDRMRroOH7E3gciXpOeNflNWxffXC8kV-SKyViWnhV_yFE3Nz5oFptPy_rNYsvTldOh_kGQWhInOnmAwzm_U8fTWCvD2RGcQ7-U5zZKX_HYxO5mS4igRFchxaa4Mq1Cyw&usqp=CAc",
    "images": [
      "https://example.com/images/smartwatch-1.jpg",
      "https://example.com/images/smartwatch-2.jpg",
      "https://example.com/images/smartwatch-3.jpg"
    ],
    "rating": 5
  },
  {
    "id": 3,
    "title": "Leather Office Chair",
    "price": 159.99,
    "discount": 20,
    "description": "Ergonomic office chair made with premium leather and adjustable height and tilt features.",
    "category": "Furniture",
    "image": "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQJLCIKz3tLBy5MAitfSTQnAEGc5eFWicLrkMOKxk7VwM-tp-8bPGwj5_3zpyOaN56cpoXbq21XvI_WF2x3ESiULaH-tsDQ89NopKeoGZay_wu8so2zoLtPg7hZhmgr3wbZHUOnVMs&usqp=CAc",
    "images": [
      "https://example.com/images/chair-1.jpg",
      "https://example.com/images/chair-2.jpg"
    ],
    "rating":5
  },
  {
    "id": 4,
    "title": "Men’s Classic Sneakers",
    "price": 59.99,
    "discount": 25,
    "description": "Durable and comfortable sneakers perfect for everyday wear with a stylish minimalist design.",
    "category": "Fashion",
    "image": "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTqidtj2MUuS1Fgs9NIbOLeu6dpIPceJMYv073z_l9wRQlzIeEAVQTujR4x2wPiRIN2QZfhzBwP_ysR7rgkWBjZFPBr3zXBbdce_sMVjFqdicuik0em5gjCeF2Apnmrj3i_DHSvYcN1&usqp=CAc",
    "images": [
      "https://example.com/images/sneakers-1.jpg",
      "https://example.com/images/sneakers-2.jpg",
      "https://example.com/images/sneakers-3.jpg"
    ],
    "rating": 5
  },
  {
    "id": 5,
    "title": "4K Ultra HD Smart TV 55”",
    "price": 699.99,
    "discount": 18,
    "description": "Smart TV with 4K resolution, HDR support, built-in streaming apps, and voice control.",
    "category": "Electronics",
    "image": "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSnvV5QCPLLUde_DclyD9FaioF9RRIJd1CHD7fAEiPRIK2Zo-sW2CKSkREEdPxqR3exwdLrRQIozeL-HWRUimHiv8kFvVE4AHjsg4DKbTIXASx5vIqXDks3GtGTL_CJwrvCvvQA7Js&usqp=CAc",
    "images": [
      "https://example.com/images/tv-1.jpg",
      "https://example.com/images/tv-2.jpg"
    ],
    "rating": 5
  },
  {
    "id": 6,
    "title": "Gaming Laptop 15.6”",
    "price": 1299.99,
    "discount": 12,
    "description": "Powerful gaming laptop with RTX graphics, 16GB RAM, and 1TB SSD storage.",
    "category": "Computers",
    "image": "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTodlu-MXyMb72WjPZI2EEwdu4TLCKbgaT1DvAVzUi-w8uiYMA3XGHix8LulkWHmHZPh1MTPRPuK2qYYL54H9n7IBy8v9Pc0QMAVYXO-luDR__diSEWuSxnadYn_U3qiFkZYnN6k7CDZg&usqp=CAc",
    "images": [
      "https://example.com/images/laptop-1.jpg",
      "https://example.com/images/laptop-2.jpg"
    ],
    "rating": 5
  },
  {
    "id": 7,
    "title": "Portable Bluetooth Speaker",
    "price": 45.99,
    "discount": 30,
    "description": "Compact speaker with rich bass, waterproof design, and 10-hour battery life.",
    "category": "Audio",
    "image": "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTuJFykrWOkIx3SOzYcyAw6B8SSrCsNKsBwn4HT7UI5LIcKmmJXStwU9aZzUFx_03kMz2MJXE5nHR4ZSiWn6U5fW_DmGeVEknMMzw7nROPm8_49h0TLdjM7Sp7YNHiINpiYZHrcbw&usqp=CAc",
    "images": [
      "https://example.com/images/speaker-1.jpg",
      "https://example.com/images/speaker-2.jpg"
    ],
    "rating": 5
  },
  {
    "id": 8,
    "title": "Stainless Steel Water Bottle",
    "price": 19.99,
    "discount": 8,
    "description": "Double-wall insulated bottle keeps drinks cold for 24 hours or hot for 12 hours.",
    "category": "Accessories",
    "image": "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTuJFykrWOkIx3SOzYcyAw6B8SSrCsNKsBwn4HT7UI5LIcKmmJXStwU9aZzUFx_03kMz2MJXE5nHR4ZSiWn6U5fW_DmGeVEknMMzw7nROPm8_49h0TLdjM7Sp7YNHiINpiYZHrcbw&usqp=CAc",
    "images": [
      "https://example.com/images/bottle-1.jpg",
      "https://example.com/images/bottle-2.jpg"
    ],
    "rating": 5
  },
  {
    "id": 9,
    "title": "Women’s Leather Handbag",
    "price": 89.99,
    "discount": 22,
    "description": "Elegant genuine leather handbag with adjustable strap and multiple compartments.",
    "category": "Fashion",
    "image": "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTqidtj2MUuS1Fgs9NIbOLeu6dpIPceJMYv073z_l9wRQlzIeEAVQTujR4x2wPiRIN2QZfhzBwP_ysR7rgkWBjZFPBr3zXBbdce_sMVjFqdicuik0em5gjCeF2Apnmrj3i_DHSvYcN1&usqp=CAc",
    "images": [
      "https://example.com/images/handbag-1.jpg",
      "https://example.com/images/handbag-2.jpg"
    ],
    "rating": 5
  },
  {
    "id": 10,
    "title": "Cordless Vacuum Cleaner",
    "price": 149.99,
    "discount": 17,
    "description": "Lightweight cordless vacuum with strong suction and 40-minute runtime.",
    "category": "Home Appliances",
    "image": "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTWg5YZlUDRMRroOH7E3gciXpOeNflNWxffXC8kV-SKyViWnhV_yFE3Nz5oFptPy_rNYsvTldOh_kGQWhInOnmAwzm_U8fTWCvD2RGcQ7-U5zZKX_HYxO5mS4igRFchxaa4Mq1Cyw&usqp=CAc",
    "images": [
      "https://example.com/images/vacuum-1.jpg",
      "https://example.com/images/vacuum-2.jpg"
    ],
    "rating": 5
  }
]


allProducts(){
  return this.products
}


AddProduct(opj:Product){
  this.products.push(opj)
  console.log(this.products);

}


gitById(id:number)
{
  return this.products.find(p=>p.id==id)

}


updateProduct(id:number , obj:Product){

  this.products[this.products.findIndex(p=>p.id==id)]=obj
  

}


deleteProduct(id:number){
this.products.splice(this.products.findIndex(p=>p.id==id),1)
}


 
cart(idGroup:any){

  return this.products.filter(p=>idGroup.includes(p.id))

}


}
