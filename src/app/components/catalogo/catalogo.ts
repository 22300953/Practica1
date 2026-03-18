import { Component,inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ProductCardComponent } from '../producto/producto';
import { ProductsService } from '../../services/productos.service';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css',
})

export class CatalogoComponent {
 private productsService = inject(ProductsService);

products = toSignal(
  this.productsService.getAll(),
  { initialValue: [] }
);
}
