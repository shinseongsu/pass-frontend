import { callApi, type CallOptions } from './http';

/**
 * One in-app notification (C7: the app list is the only channel for users for now). `message` is a finished Korean
 * sentence from the server, shown as plain text. Newest first.
 */
export type UserNotification = {
  id: string;
  templateCode: string;
  severity: 'INFO' | 'WARN';
  message: string;
  createdAt: string;
};

type Base = Pick<CallOptions, 'baseUrl' | 'signal'>;

export const fetchNotifications = (limit = 50, base: Base = {}) =>
  callApi<{ notifications: UserNotification[] }>(`/api/v1/notifications?limit=${limit}`, {
    ...base,
    retryLogin: true,
  });
