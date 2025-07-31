import { Component } from '@angular/core';
import { NavBar } from '../../core/layout/nav-bar/nav-bar';
import { TrainerList } from './list/trainer-list';

@Component({
  selector: 'app-trainer-page',
  templateUrl: './trainer-page.html',
  imports: [TrainerList, NavBar],
})
export class TrainerPage {}
