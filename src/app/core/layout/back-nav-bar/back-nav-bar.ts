import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Menubar } from 'primeng/menubar';

@Component({
  selector: 'app-back-nav-bar',
  templateUrl: './back-nav-bar.html',
  imports: [Menubar, RouterLink],
})
export class BackNavBar {}
