import { Component, DestroyRef, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { POSTSTORE } from '../../../store/post';
import { HotToastService } from '@ngxpert/hot-toast';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';
import { CommentsList } from './commentsList/comments-list';
import { MakeComment } from './makeComment/make-comment';
import { CommentLoading } from "../../comment-loading/comment-loading";
@Component({
  selector: 'app-comments',
  imports: [MatIcon, MatIconButton, CommentsList, MakeComment, CommentLoading],
  templateUrl: './comments.html',
})
export class Comments {
  data = inject(MAT_DIALOG_DATA);
  matDialog = inject(MatDialogRef);
  postStore = inject(POSTSTORE);
  toast = inject(HotToastService);
  destroy = inject(DestroyRef);

  constructor() {
    if (!this.data) {
      this.toast.error('No post selected');
      this.matDialog.close();
      return;
    }
    this.postStore.getPostComment(this.data);
  }
}
