'use client';
import { useEffect, useState } from 'react';
import { useAtomValue } from 'jotai';
import { Bell, TriangleAlert } from 'lucide-react';
import { fetchNotifications, time, type UserNotification } from '@pass/api-client';
import { virtualRefreshAtom } from '@pass/state';

/**
 * C7: in-app notifications are the only channel for now (no push, no mail). The server writes the sentence; it is shown
 * as plain text. When the list cannot be read the section stays out of the way.
 */
export function NotificationList() {
  const [items, setItems] = useState<UserNotification[] | null>(null);
  const tick = useAtomValue(virtualRefreshAtom);
  useEffect(() => {
    const controller = new AbortController();
    void fetchNotifications(30, { signal: controller.signal }).then((answer) => {
      if (!controller.signal.aborted) setItems(answer.ok ? answer.data.notifications : null);
    });
    return () => controller.abort();
  }, [tick]);
  if (items === null) return null;
  return (
    <section className="panel" aria-label="알림">
      <h2 className="section-title">알림</h2>
      {items.length === 0 ? (
        <p className="muted-note">아직 알림이 없어요</p>
      ) : (
        <ul className="note-list">
          {items.map((item) => {
            const warn = item.severity === 'WARN';
            return (
              <li key={item.id} className={warn ? 'warn' : ''}>
                <span className={`icon-tile ${warn ? 'warn' : ''}`} aria-hidden="true">{warn ? <TriangleAlert /> : <Bell />}</span>
                <div>
                  <span className="note-text">{item.message}</span>
                  <span className="muted-note">{time(item.createdAt)}</span>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
