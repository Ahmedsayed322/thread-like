import { Component, computed, inject, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { TimeagoPipe } from 'ngx-timeago';
import { IPost } from '../../models/post';

import { APPSTORE } from '../../store/app';
import { NgClass } from '@angular/common';
import { POSTSTORE } from '../../store/post';

@Component({
  selector: 'app-post',
  imports: [MatIcon, TimeagoPipe, NgClass],
  templateUrl: './post.html',
})
export class Post {
  post = input.required<IPost>();

  appStore = inject(APPSTORE);
  postStore = inject(POSTSTORE);

  isLiked = computed(() => this.appStore.isLiked(this.post()._id));
  postComments = computed(() => this.post().commentCount);

  triggerLike() {
    this.postStore.likePost(this.post()._id);
  }
}
