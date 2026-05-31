import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { finalize, take } from 'rxjs/operators';
import { APPSTORE } from '../../../../store/app';
import { AUTHSTORE } from '../../../../store/auth';
import { HotToastService } from '@ngxpert/hot-toast';

@Component({
  selector: 'app-upload-picture',
  imports: [MatIcon, ReactiveFormsModule],
  templateUrl: './upload-picture.html',
  standalone: true,
})
export class UploadPicture {
  app = inject(APPSTORE);
  auth = inject(AUTHSTORE);
  isDragging = false;
  preview: string | null = null;
  dialog = inject(MatDialogRef);
  toast = inject(HotToastService);
  isUploading = signal<boolean>(false);
  form = new FormGroup({
    image: new FormControl<File | null>(null),
  });
  onDragOver(e: DragEvent) {
    e.preventDefault();
    this.isDragging = true;
  }
  onFileChange(e: Event) {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (file) {
      this.form.patchValue({ image: file });
      this.preview = URL.createObjectURL(file); 
    }
  }

  onDrop(e: DragEvent) {
    e.preventDefault();
    this.isDragging = false;
    const file = e.dataTransfer?.files[0];
    if (file) {
      this.form.patchValue({ image: file });
      this.preview = URL.createObjectURL(file);
    }
  }

  removeImage(e: Event) {
    e.stopPropagation();
    this.form.patchValue({ image: null });
    this.preview = null;
  }

  uploadImage() {
    const file = this.form.get('image')?.value;
    if (!file) return;

    const formData = new FormData();
    formData.append('profile', file);
    this.isUploading.set(true);
    this.auth
      .uploadPic({ file: formData, dialogId: this.dialog.id })
      .pipe(
        take(1),
        finalize(() => this.isUploading.set(false)),
      )
      .subscribe({
        next: () => {
          this.toast.success('Profile photo updated!');
        },
        error: () => {
          this.toast.error('Failed to upload photo. Please try again.');
        },
      });

  }
}
