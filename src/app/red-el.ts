import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appRedEl]',
})
export class RedEl {
  constructor(el: ElementRef) {
    el.nativeElement.style.color = 'red';
  }
}
