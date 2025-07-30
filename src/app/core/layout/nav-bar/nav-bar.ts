import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Avatar } from 'primeng/avatar';
import { Menubar } from 'primeng/menubar';
import { map } from 'rxjs';
import { AuthApi } from '../../auth/auth-api';

@Component({
  selector: 'app-nav-bar',
  templateUrl: './nav-bar.html',
  imports: [Menubar, Avatar],
})
export class NavBar {
  #authApi = inject(AuthApi);

  currentUser = toSignal(
    this.#authApi.getMe().pipe(map((response) => response.data)),
  );
}
