import { Component, inject, signal } from '@angular/core';
import { AUTHSTORE } from '../../../store/auth';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';
import {
  FormBuilder,
  FormControl,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { POSTSTORE } from '../../../store/post';
import { HotToastService } from '@ngxpert/hot-toast';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-create-post',
  imports: [MatIcon, MatIconButton, FormsModule, ReactiveFormsModule],
  templateUrl: './create-post.html',
  host: {
    class: 'pb-8',
  },
})
export class CreatePost {
  auth = inject(AUTHSTORE);
  post = inject(POSTSTORE);
  fb = inject(FormBuilder);
  toast = inject(HotToastService);
  preview = signal<string | null>(null);
  form = this.fb.group({
    content: new FormControl<string | null>('', Validators.minLength(10)),
    image: new FormControl<File | null>(null),
  });
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) {
      this.form.patchValue({ image: file });
      this.preview.set(URL.createObjectURL(file));
    }
  }
  checkError(controlName: string, errorName: string) {
    return this.form.get(controlName)?.dirty && this.form.get(controlName)?.hasError(errorName);
  }
  onSubmit() {
    if (this.form.invalid) {
      return;
    }
    const formData = new FormData();
    const { content, image } = this.form.value;
    if (content) {
      formData.append('content', content!);
    }
    if (image) {
      formData.append('image', image!);
    }
    this.post
      .createPost(formData)
      .pipe(
        finalize(() => {
          this.form.reset();
          this.preview.set(null);
        }),
      )
      .subscribe({
        next: ({ message }) => this.toast.success(message),
        error: (e) => this.toast.error(e),
      });
  }
}
