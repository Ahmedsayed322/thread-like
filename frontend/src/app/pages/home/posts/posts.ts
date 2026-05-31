import { Component, inject } from '@angular/core';
import { Post } from '../../../components/post/post';
import { POSTSTORE } from '../../../store/post';
import { SkeletonLoading } from "../../../components/skeleton-loading/skeleton-loading";

@Component({
  selector: 'app-posts',
  imports: [Post, SkeletonLoading],
  templateUrl: './posts.html',
})
export class Posts {
  post = inject(POSTSTORE);

  constructor() {
    this.post.getAllPosts()
  }
}
