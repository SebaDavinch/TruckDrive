import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { pb } from '../lib/pb';
import type { Notification } from '../types';

export function useNotifications(userId: string | undefined) {
  return useQuery({
    queryKey: ['notifications', userId],
    queryFn: () =>
      pb.collection('notifications').getFullList<Notification>({
        filter: `user="${userId}"`,
        sort:   '-created',
      }),
    enabled: !!userId,
    refetchInterval: 30_000,
  });
}

export function useUnreadCount(userId: string | undefined) {
  return useQuery({
    queryKey: ['notif-unread', userId],
    queryFn: async () => {
      const res = await pb.collection('notifications').getList<Notification>(1, 1, {
        filter: `user="${userId}" && read=false`,
      });
      return res.totalItems;
    },
    enabled: !!userId,
    refetchInterval: 30_000,
  });
}

export function useMarkAllRead(userId: string | undefined) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const unread = await pb.collection('notifications').getFullList<Notification>({
        filter: `user="${userId}" && read=false`,
      });
      await Promise.all(unread.map(n => pb.collection('notifications').update(n.id, { read: true })));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['notifications', userId] });
      qc.invalidateQueries({ queryKey: ['notif-unread', userId] });
    },
  });
}
