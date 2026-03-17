import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discountLabel',
  standalone: false
})
export class DiscountLabelPipe implements PipeTransform {

  transform(discount: number | null | undefined): string {
    if (discount == null || Number.isNaN(discount) || discount <= 0) {
      return 'Sin oferta';
    }

    return `${discount}% OFF`;
  }

}
