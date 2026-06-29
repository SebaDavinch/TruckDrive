import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { pb } from '../lib/pb';
import type { JobContract } from '../types';

interface MarketFilters {
  game?:    string;
  urgency?: string;
  minKm?:   number;
  tags?:    string[];
  page?:    number;
}

export function useMarket(filters: MarketFilters = {}) {
  const { game, urgency, minKm, tags = [], page = 1 } = filters;

  const parts: string[] = ['taken=false'];
  if (game)    parts.push(`game="${game}" || game="both"`);
  if (urgency) parts.push(`urgency="${urgency}"`);
  if (minKm)   parts.push(`distance>=${minKm}`);
  if (tags.length) parts.push(tags.map(t => `tags~"${t}"`).join('||'));

  return useQuery({
    queryKey: ['market', filters],
    queryFn: () =>
      pb.collection('job_contracts').getList<JobContract>(page, 20, {
        filter: parts.join('&&'),
        sort:   '-created',
      }),
  });
}

export function useTakeJob() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (jobId: string) =>
      pb.collection('job_contracts').update<JobContract>(jobId, { taken: true }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['market'] }),
  });
}
