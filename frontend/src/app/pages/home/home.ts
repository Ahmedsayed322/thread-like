import { Component, inject } from '@angular/core';
import { AUTHSTORE } from '../../store/auth';
import { CreatePost } from './create-post/create-post';
import { Posts } from './posts/posts';

@Component({
  selector: 'app-home',
  imports: [CreatePost, Posts],
  templateUrl: './home.html',
  standalone: true,

})
export class Home {
  auth = inject(AUTHSTORE);
}
