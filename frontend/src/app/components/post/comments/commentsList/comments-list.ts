import { Component, inject } from '@angular/core';
import { Comment } from './comment/comment';
import { POSTSTORE } from '../../../../store/post';

@Component({
  selector: 'app-comments-list',
  imports: [Comment],
  templateUrl: './comments-list.html',
  host: {
    class:
      'flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-2 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-surface-border',
  },
})
export class CommentsList {
  postStore = inject(POSTSTORE);
}
