import { Component, effect, inject, input, signal } from '@angular/core';
import { IComment } from '../../../../../models/comment';
import { TimeagoPipe } from 'ngx-timeago';
import { AUTHSTORE } from '../../../../../store/auth';
import { MatIcon } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { POSTSTORE } from '../../../../../store/post';

@Component({
  selector: 'app-comment',
  imports: [TimeagoPipe, MatIcon, FormsModule],
  templateUrl: './comment.html',
})
export class Comment {
  comment = input.required<IComment>();
  authStore = inject(AUTHSTORE);
  postStore = inject(POSTSTORE);
  content = signal<string>('');
  isEditing = signal<boolean>(false);
  startEdit() {
    this.isEditing.set(!this.isEditing());
  }
  cancelEdit() {
    this.isEditing.set(false);
    this.content.set(this.comment().content);
  }
  submitEdit() {
    this.isEditing.set(false);
    this.postStore.editComment({ commentId: this.comment()._id, content: this.content() });
  }
  constructor() {
    effect(() => {
      this.content.update(() => this.comment().content);
    });
  }
}
