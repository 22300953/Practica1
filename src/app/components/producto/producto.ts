import { Component,Input } from '@angular/core';
import { Product } from '../../models/producto.model';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-card',
  standalone:true,
  imports: [CurrencyPipe],
  templateUrl: './producto.html',
  styleUrl: './producto.css',
})
export class ProductCardComponent {
@Input({required:true})product!:Product;
}
