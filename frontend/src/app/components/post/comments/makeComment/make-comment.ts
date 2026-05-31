import { Component, inject, input, output, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { POSTSTORE } from '../../../../store/post';
import { HotToastService } from '@ngxpert/hot-toast';
import { AUTHSTORE } from '../../../../store/auth';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-make-comment',
  imports: [MatIcon, FormsModule, RouterLink],
  templateUrl: './make-comment.html',
})
export class MakeComment {
  form = viewChild.required<HTMLFormElement>('form');
  closeDialog = output();
  postId = input.required<string>();
  postStore = inject(POSTSTORE);
  authStore = inject(AUTHSTORE);
  toast = inject(HotToastService);
  onSubmit(form: NgForm) {
    if (form.invalid) return;
    this.postStore.createComment(this.postId(), form.value.content).subscribe({
      next: () => this.toast.success('Comment created successfully'),
      error: (error) => this.toast.error(error),
    });
    form.resetForm();
  }
}
