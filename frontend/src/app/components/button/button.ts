import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [NgClass],
  standalone: true,
  templateUrl: './button.html',
})
export class Button {
  type = input.required<string>();
  isDisable = input<boolean>();
}
