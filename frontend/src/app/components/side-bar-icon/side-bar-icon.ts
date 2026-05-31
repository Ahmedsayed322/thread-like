import { Component, computed, inject, input, signal } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';
import { NgClass } from '@angular/common';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-side-bar-icon',
  imports: [MatIcon, MatIconButton, RouterLink, NgClass],
  templateUrl: './side-bar-icon.html',
  standalone: true,
})
export class SideBarIcon {
  type = input.required<string>();
  route = input<string[]>();
  info = input<string>();
  router = inject(Router);

  currentUrl = signal(this.router.url);

  constructor() {
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => {
      this.currentUrl.set(this.router.url); 
    });
  }

  isActiveRoute = computed(() => {
    const url = this.currentUrl(); 
    const fragment = url === '/' ? 'home' : url.split('/')[1];
    if (this.route()) {
      return fragment === this.route()![0];
    }
    return false;
  });
}
