import { Directive, ElementRef, Input, OnChanges, Renderer2, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appOfferHighlight]',
  standalone: false
})
export class OfferHighlightDirective implements OnChanges {
  @Input() appOfferHighlight: boolean = false;

  constructor(private readonly elementRef: ElementRef<HTMLElement>, private readonly renderer: Renderer2) {}

  ngOnChanges(changes: SimpleChanges): void {
    // Evita reaplicar estilos cuando este input no
    //  cambió en el ciclo actual.
    if (!changes['appOfferHighlight']) {
      return;
    }

    const textColor = this.appOfferHighlight ? '#1f7a1f' : '#6c757d';
    const fontWeight = this.appOfferHighlight ? '700' : '500';

    this.renderer.setStyle(this.elementRef.nativeElement, 'color', textColor);
    this.renderer.setStyle(this.elementRef.nativeElement, 'font-weight', fontWeight);
  }
}
