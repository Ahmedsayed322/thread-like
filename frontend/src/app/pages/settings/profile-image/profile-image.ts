import { Component, inject } from '@angular/core';

import { MatIcon } from '@angular/material/icon';
import { AUTHSTORE } from '../../../store/auth';

@Component({
  selector: 'app-profile-image',
  imports: [MatIcon],
  templateUrl: './profile-image.html',
  standalone: true,
})
export class ProfileImage {
  auth = inject(AUTHSTORE);
}
