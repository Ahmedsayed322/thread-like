import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { postRes } from '../models/post';
import { environment } from '../environments/environment.js';

@Injectable({
  providedIn: 'root',
})
export class PostApi {
  private httpClient = inject(HttpClient);
  createPostApi(Data: FormData) {
    return this.httpClient.post(environment.host + 'api/posts', Data);
  }
  getAllPostsApi() {
    return this.httpClient.get<postRes>(environment.host + 'api/posts');
  }
  likePostApi(postId: string) {
    return this.httpClient.patch(environment.host + `api/posts/like/${postId}`, {});
  }
}
