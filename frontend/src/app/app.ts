import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToggleModes } from './layout/toggle-modes/toggle-modes';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToggleModes],
  templateUrl: './app.html',
  standalone: true,
})
export class App {}
