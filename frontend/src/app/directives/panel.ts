import { Directive } from '@angular/core';

@Directive({
  selector: '[appPanel]',
  standalone: true,
  host: {
    class: 'p-8 bg-surface-card shadow-lg rounded-lg',
  },
})
export class Panel {

}
