import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { pb } from '../lib/pb';
import type { HiringApplication } from '../types';

export function useApplications(companyId: string | undefined) {
  return useQuery({
    queryKey: ['applications', companyId],
    queryFn: () =>
      pb.collection('hiring_applications').getFullList<HiringApplication>({
        filter: `company="${companyId}" && status="pending"`,
        sort:   '-created',
        expand: 'user',
      }),
    enabled: !!companyId,
  });
}

export function useApply(companyId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ userId, message, dlcOwned }: { userId: string; message?: string; dlcOwned: string[] }) =>
      pb.collection('hiring_applications').create<HiringApplication>({
        company:   companyId,
        user:      userId,
        message,
        status:    'pending',
        dlc_owned: dlcOwned,
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['applications', companyId] }),
  });
}

export function useResolveApplication() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, companyId, userId, accept }: { id: string; companyId: string; userId: string; accept: boolean }) => {
      await pb.collection('hiring_applications').update(id, {
        status: accept ? 'accepted' : 'rejected',
      });
      if (accept) {
        await pb.collection('company_members').create({
          company:   companyId,
          user:      userId,
          role:      'driver',
          status:    'offline',
          km_total:  0,
          km_season: 0,
          income:    0,
          trips:     0,
          rating:    0,
          joined_at: new Date().toISOString(),
        });
      }
    },
    onSuccess: (_d, { companyId }) => {
      qc.invalidateQueries({ queryKey: ['applications', companyId] });
      qc.invalidateQueries({ queryKey: ['company-members', companyId] });
    },
  });
}
