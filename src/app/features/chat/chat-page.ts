import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterOutlet } from '@angular/router';
import { Avatar } from 'primeng/avatar';
import { Card } from 'primeng/card';
import { map } from 'rxjs';
import { AuthStore } from '../../core/auth/auth-store';
import { ChatApi } from './chat-api';
import { ChatItem } from './item/chat-item';

@Component({
  selector: 'app-chat-page',
  templateUrl: './chat-page.html',
  imports: [RouterOutlet, Card, ChatItem, Avatar],
})
export class ChatPage {
  #chatApi = inject(ChatApi);
  #authStore = inject(AuthStore);
  #router = inject(Router);

  protected currentUser = this.#authStore.currentUser;

  chats = toSignal(
    this.#chatApi
      .getChats({ page: '1', limit: '10' })
      .pipe(map((response) => response.data)),
    { initialValue: [] },
  );

  changeChat(chatId: string) {
    this.#router.navigate(['/chats', chatId]);
  }
}
