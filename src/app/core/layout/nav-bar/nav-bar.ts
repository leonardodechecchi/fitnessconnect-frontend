import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { Avatar } from 'primeng/avatar';
import { Menu } from 'primeng/menu';
import { Menubar } from 'primeng/menubar';
import { map } from 'rxjs';
import { AuthApi } from '../../auth/auth-api';

@Component({
  selector: 'app-nav-bar',
  templateUrl: './nav-bar.html',
  imports: [Menubar, Avatar, Menu],
})
export class NavBar {
  #authApi = inject(AuthApi);
  #router = inject(Router);

  menuItems: MenuItem[] = [
    {
      icon: 'pi pi-comments',
      label: 'Chats',
      command: () => this.#router.navigate(['/chats']),
    },
    {
      icon: 'pi pi-sign-out',
      label: 'Logout',
      command: () =>
        this.#authApi
          .logout()
          .subscribe(() => this.#router.navigate(['/login'])),
    },
  ];

  currentUser = toSignal(
    this.#authApi.getMe().pipe(map((response) => response.data)),
  );
}
