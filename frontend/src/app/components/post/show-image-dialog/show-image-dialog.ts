import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-show-image-dialog',
  imports: [],
  templateUrl: './show-image-dialog.html',
})
export class ShowImageDialog {
  data = inject(MAT_DIALOG_DATA);
 
}
