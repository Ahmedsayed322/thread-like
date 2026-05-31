import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ICommentApi, ICreateComment } from '../models/comment.js';
import { environment } from '../environments/environment.js';

@Injectable({
  providedIn: 'root',
})
export class CommentApi {
  private httpClient = inject(HttpClient);

  getComments(postId: string) {
    return this.httpClient.get<ICommentApi>(environment.host + `api/comments/${postId}`);
  }
  createComment(postId: string, content: string) {
    return this.httpClient.post<ICreateComment>(environment.host + `api/comments/${postId}`, {
      content,
    });
  }
  myCommentsApi(postId: string) {
    return this.httpClient.get<ICommentApi>(environment.host + `api/comments/my/${postId}`);
  }
  deleteComment(commentId: string) {
    return this.httpClient.delete(environment.host + `api/comments/${commentId}`);
  }
  editComment(commentId: string, content: string) {
    return this.httpClient.put(environment.host + `api/comments/${commentId}`, { content });
  }
}
