import { Component, computed, inject, input, signal } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { TimeagoPipe } from 'ngx-timeago';
import { IPost } from '../../models/post';

import { APPSTORE } from '../../store/app';
import { NgClass } from '@angular/common';
import { POSTSTORE } from '../../store/post';
import { AUTHSTORE } from '../../store/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-post',
  imports: [MatIcon, TimeagoPipe, NgClass],
  templateUrl: './post.html',
})
export class Post {
  post = input.required<IPost>();
  authStore = inject(AUTHSTORE);
  appStore = inject(APPSTORE);
  postStore = inject(POSTSTORE);
  router = inject(Router);
  menuOpen = signal(false);
  isEditing = signal(false);

  isLiked = computed(() => this.appStore.isLiked(this.post()._id));
  postComments = computed(() => this.post().commentCount);

  triggerLike() {
    if (!this.authStore.isLoggedIn()) {
      this.router.navigate(['auth', 'login']);
    }
    this.postStore.likePost(this.post()._id);
  }
}
