import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { pb } from '../lib/pb';
import type { PlatformEvent, EventParticipant } from '../types';

export function useEvents(kind?: string) {
  return useQuery({
    queryKey: ['events', kind],
    queryFn: () => {
      const filter = kind
        ? `published=true && kind="${kind}"`
        : 'published=true';
      return pb.collection('events').getFullList<PlatformEvent>({
        filter,
        sort: 'date',
        expand: 'organizer',
      });
    },
  });
}

export function useFeaturedEvent() {
  return useQuery({
    queryKey: ['events-featured'],
    queryFn: () =>
      pb.collection('events').getFirstListItem<PlatformEvent>(
        'published=true && featured=true',
        { expand: 'organizer', sort: 'date' }
      ),
    retry: false,
  });
}

export function useMyEventRegistrations(userId: string | undefined) {
  return useQuery({
    queryKey: ['my-events', userId],
    queryFn: () =>
      pb.collection('event_participants').getFullList<EventParticipant>({
        filter: `user="${userId}"`,
        expand: 'event',
      }),
    enabled: !!userId,
  });
}

export function useJoinEvent(eventId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (userId: string) =>
      pb.collection('event_participants').create<EventParticipant>({
        event: eventId,
        user:  userId,
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['events'] });
      qc.invalidateQueries({ queryKey: ['my-events'] });
    },
  });
}
