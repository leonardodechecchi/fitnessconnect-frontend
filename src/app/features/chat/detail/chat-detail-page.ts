import { Component, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Button } from 'primeng/button';
import { Card } from 'primeng/card';
import { InputText } from 'primeng/inputtext';
import { map, switchMap } from 'rxjs';
import { ChatApi } from '../chat-api';

@Component({
  selector: 'app-chat-detail-page',
  templateUrl: './chat-detail-page.html',
  imports: [InputText, Button, Card],
})
export class ChatDetailPage {
  #chatApi = inject(ChatApi);

  readonly chatId = input.required<string>();

  chat = toSignal(
    toObservable(this.chatId).pipe(
      switchMap((chatId) =>
        this.#chatApi
          .getChat({ chatId })
          .pipe(map((response) => response.data)),
      ),
    ),
  );
}
