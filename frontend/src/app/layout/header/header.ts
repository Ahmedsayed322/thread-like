import { Component, inject } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';
import { APPSTORE } from '../../store/app';

@Component({
  selector: 'app-header',
  imports: [MatIcon, MatIconButton],
  templateUrl: './header.html',
  standalone: true,
  host: {
    class: 'block h-12 bg-gray-50 dark:bg-surface  shadow-sm mb-0.5',
  },
})
export class Header {
  app = inject(APPSTORE);
}
