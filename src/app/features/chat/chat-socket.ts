import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { io, Socket } from 'socket.io-client';

@Injectable({ providedIn: 'root' })
export class ChatSocket {
  #socket: Socket;

  #messages$: BehaviorSubject<string>;
  messages$: Observable<string>;

  constructor() {
    this.#socket = io('http://localhost:3000/chats', { autoConnect: false });
    this.#messages$ = new BehaviorSubject('');
    this.messages$ = this.#messages$.asObservable();

    this.#socket.on('chatMessage', (message: string) =>
      this.#messages$.next(message),
    );

    this.#socket.on('connect_error', (err) => console.error(err));
  }

  sendMessage(message: string) {
    this.#socket.emit('chatMessage', message);
  }
}
