import { Component, inject } from '@angular/core';
import { APPSTORE } from '../../store/app';

import { SideBarIcon } from '../../components/side-bar-icon/side-bar-icon';

import { AUTHSTORE } from '../../store/auth';

@Component({
  selector: 'app-side-bar',
  imports: [SideBarIcon],
  templateUrl: './side-bar.html',
  standalone: true,
  host: {
    class:
      'fixed z-10 w-16 h-[calc(100%-3rem)] bg-gray-50 dark:bg-surface border-r border-gray-200 dark:border-surface-border flex flex-col items-center justify-between py-4 gap-2 transition-transform duration-150  rounded-lg linear',
    '[class.-translate-x-100]': '!app.showSideBar()',
  },
})
export class SideBar {
  app = inject(APPSTORE);
  auth = inject(AUTHSTORE);

  navItems = [{ type: 'home', title: 'Home', route: ['home'] }];
}
