import { components, paths } from '../../shared/api/types';

export type CreateChatInput = components['schemas']['Create Chat Input'];

export type CreateChatResponse =
  paths['/chats/']['post']['responses']['200']['content']['application/json'];

export type GetChatsQuery = paths['/chats/']['get']['parameters']['query'];

export type GetChatsResponse =
  paths['/chats/']['get']['responses']['200']['content']['application/json'];

export type GetChatPath = paths['/chats/{chatId}']['get']['parameters']['path'];

export type GetChatResponse =
  paths['/chats/{chatId}']['get']['responses']['200']['content']['application/json'];

export type GetChatMessagesPath =
  paths['/chats/{chatId}/messages']['get']['parameters']['path'];

export type GetChatMessagesResponse =
  paths['/chats/{chatId}/messages']['get']['responses']['200']['content']['application/json'];
