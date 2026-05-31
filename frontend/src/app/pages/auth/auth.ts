import { Component } from '@angular/core';
import { SideImage } from './side-image/side-image';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth',
  imports: [SideImage, RouterOutlet],
  templateUrl: './auth.html',
  standalone: true,
})
export class Auth {}
