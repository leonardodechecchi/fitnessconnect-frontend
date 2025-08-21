import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {
  CreateChatInput,
  CreateChatResponse,
  GetChatPath,
  GetChatResponse,
  GetChatsQuery,
  GetChatsResponse,
} from './chat-types';

@Injectable({ providedIn: 'root' })
export class ChatApi {
  #http = inject(HttpClient);

  #baseUrl = `http://localhost:3000/chats`;

  createChat(input: CreateChatInput) {
    return this.#http.post<CreateChatResponse>(this.#baseUrl, input);
  }

  getChats(query: GetChatsQuery) {
    return this.#http.get<GetChatsResponse>(this.#baseUrl, { params: query });
  }

  getChat(path: GetChatPath) {
    return this.#http.get<GetChatResponse>(`${this.#baseUrl}/${path.chatId}`);
  }
}
