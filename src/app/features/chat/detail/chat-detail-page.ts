import { Component, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Button } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { ScrollPanel } from 'primeng/scrollpanel';
import { map, switchMap } from 'rxjs';
import { ChatApi } from '../chat-api';
import { ChatSocket } from '../chat-socket';

@Component({
  selector: 'app-chat-detail-page',
  templateUrl: './chat-detail-page.html',
  imports: [InputText, Button, ReactiveFormsModule, ScrollPanel],
})
export class ChatDetailPage {
  #chatApi = inject(ChatApi);
  #chatSocket = inject(ChatSocket);

  readonly chatId = input.required<string>();

  messages = this.#chatSocket.messages;

  protected messageInput = new FormControl<string>('', {
    nonNullable: true,
    validators: Validators.required,
  });

  chat = toSignal(
    toObservable(this.chatId).pipe(
      switchMap((chatId) =>
        this.#chatApi
          .getChat({ chatId })
          .pipe(map((response) => response.data)),
      ),
    ),
  );

  sendMessage() {
    const chat = this.chat();

    if (!chat) return;

    const message = this.messageInput.getRawValue();
    this.#chatSocket.sendMessage({ content: message, chatId: chat.id });
    this.messageInput.reset();
  }
}
