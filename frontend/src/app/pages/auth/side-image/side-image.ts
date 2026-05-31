import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-side-image',
  imports: [MatIcon],
  templateUrl: './side-image.html',
  standalone: true,
})
export class SideImage {
  features = [
    {
      icon: 'edit_note',
      title: 'Write & publish posts',
      sub: 'Share your thoughts with the community',
    },
    { icon: 'forum', title: 'Comment & engage', sub: 'Join conversations that matter' },
    { icon: 'admin_panel_settings', title: 'Admin moderation', sub: 'Keep the space safe & clean' },
  ];
}
