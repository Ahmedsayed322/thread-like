import { Component } from '@angular/core';
import { SideBar } from "../side-bar/side-bar";
import { Header } from "../header/header";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-content',
  imports: [RouterOutlet, SideBar, Header],
  templateUrl: './content.html',
  standalone: true,

  
})
export class Content {}
