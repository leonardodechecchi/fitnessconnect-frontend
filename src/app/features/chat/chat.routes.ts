import { Routes } from '@angular/router';
import { ChatPage } from './chat-page';
import { ChatDetailPage } from './detail/chat-detail-page';

export const chatRoutes: Routes = [
  {
    path: 'chats',
    component: ChatPage,
    children: [
      {
        path: ':chatId',
        component: ChatDetailPage,
      },
    ],
  },
];
