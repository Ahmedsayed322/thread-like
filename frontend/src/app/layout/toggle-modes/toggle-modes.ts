import { Component, inject } from '@angular/core';
import { ModeToggleButton } from '../../components/mode-toggle-button/mode-toggle-button';
import { APPSTORE } from '../../store/app';

@Component({
  selector: 'app-toggle-modes',
  imports: [ModeToggleButton],
  templateUrl: './toggle-modes.html',
})
export class ToggleModes {
  app = inject(APPSTORE);
}
