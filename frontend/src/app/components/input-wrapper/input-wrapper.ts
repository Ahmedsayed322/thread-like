import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-input-wrapper',
  standalone: true,
  templateUrl: './input-wrapper.html',
  imports: [NgClass],
})
export class InputWrapper {
  sideBorder = input<boolean>(true);
  error = input<boolean>();
}
