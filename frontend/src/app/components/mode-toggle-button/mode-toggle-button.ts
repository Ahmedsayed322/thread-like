import { Component, effect, inject } from '@angular/core';
import { APPSTORE } from '../../store/app';

import { SideBarIcon } from '../side-bar-icon/side-bar-icon';

@Component({
  selector: 'app-mode-toggle-button',
  imports: [SideBarIcon],
  templateUrl: './mode-toggle-button.html',
  //     'fixed right-0 top-20  w-1.5 h-12 hover:w-18 dark:bg-brand-600 dark:hover:bg-brand-600/70 bg-[#0f0f1f] hover:bg-[#0f0f1f]/90 rounded-l-xl cursor-pointer transition-all duration-300 ease-in-out flex items-center justify-start overflow-hidden group z-50',
})
export class ModeToggleButton {
  app = inject(APPSTORE);
  constructor() {
    effect(() => {
      console.log(this.app.currentMode());

      document.documentElement.className = this.app.currentMode();
    });
  }
}
