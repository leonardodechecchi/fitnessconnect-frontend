import { Component, computed, inject, input, output } from '@angular/core';
import { Avatar } from 'primeng/avatar';
import { AuthStore } from '../../../core/auth/auth-store';
import { GetChatsResponse } from '../chat-types';

@Component({
  selector: 'app-chat-item',
  templateUrl: './chat-item.html',
  imports: [Avatar],
})
export class ChatItem {
  #authStore = inject(AuthStore);

  readonly chat = input.required<GetChatsResponse['data'][0]>();
  readonly changeChat = output<void>();

  otherMember = computed(() =>
    this.chat().members.find(
      (member) => member.id !== this.#authStore.currentUser()?.id,
    ),
  );
}
