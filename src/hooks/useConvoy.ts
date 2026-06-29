import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { pb } from '../lib/pb';
import type { Convoy, ConvoyMember } from '../types';

export function useActiveConvoy(companyId: string | undefined) {
  return useQuery({
    queryKey: ['convoy-active', companyId],
    queryFn: () =>
      pb.collection('convoys').getFirstListItem<Convoy>(
        `company="${companyId}" && status="active"`,
        { expand: 'company' }
      ),
    enabled:       !!companyId,
    retry:         false,
    refetchInterval: 10_000,
  });
}

export function useConvoyMembers(convoyId: string | undefined) {
  return useQuery({
    queryKey: ['convoy-members', convoyId],
    queryFn: () =>
      pb.collection('convoy_members').getFullList<ConvoyMember>({
        filter: `convoy="${convoyId}"`,
        expand: 'user',
      }),
    enabled:         !!convoyId,
    refetchInterval: 5_000,
  });
}

export function useLeaveConvoy() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (memberId: string) =>
      pb.collection('convoy_members').delete(memberId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['convoy-active'] }),
  });
}
