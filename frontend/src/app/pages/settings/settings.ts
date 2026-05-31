import { Component, effect, inject } from '@angular/core';
import { ProfileImage } from './profile-image/profile-image';
import { APPSTORE } from '../../store/app';
import { UpdateDataForm } from './update-data-form/update-data-form';
import { AUTHSTORE } from '../../store/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-settings',
  imports: [ProfileImage, UpdateDataForm],
  templateUrl: './settings.html',
  standalone: true,
  host: {
    class: 'block h-screen  w-full max-w-300 mx-auto my-12',
  },
})
export class Settings {
  app = inject(APPSTORE);
  auth = inject(AUTHSTORE);
  router = inject(Router);
  constructor() {
    effect(() => {
      console.log(this.auth.user());
      if (!this.auth.isLoggedIn()) {
        this.router.navigate(['/']);
      }
    });
  }
}
