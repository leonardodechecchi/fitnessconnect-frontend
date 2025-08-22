import { Injectable, signal } from '@angular/core';
import { io, Socket } from 'socket.io-client';

@Injectable({ providedIn: 'root' })
export class ChatSocket {
  #socket: Socket;

  messages = signal<{ content: string; chatId: string }[]>([]);

  constructor() {
    this.#socket = io('http://localhost:3000/chats', {
      autoConnect: false,
      withCredentials: true,
    });

    this.#socket.on(
      'chatMessage',
      (data: { content: string; chatId: string }) =>
        this.messages.update((current) => [...current, data]),
    );
    this.#socket.on('connect_error', (err) => console.error(err));
  }

  connect() {
    this.#socket.connect();
  }

  sendMessage(data: { content: string; chatId: string }) {
    this.#socket.emit('chatMessage', data);
  }
}
