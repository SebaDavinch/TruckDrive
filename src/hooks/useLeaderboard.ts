import { useQuery } from '@tanstack/react-query';
import { pb } from '../lib/pb';
import type { Company, LeaderboardEntry } from '../types';

export type LeaderboardMetric = 'km_season' | 'income' | 'rating';

export function useLeaderboard(metric: LeaderboardMetric = 'km_season', page = 1) {
  return useQuery({
    queryKey: ['leaderboard', metric, page],
    queryFn: async () => {
      const result = await pb.collection('companies').getList<Company>(page, 50, {
        sort:   `-${metric}`,
        expand: 'owner',
      });
      // attach rank based on position in page
      const offset = (page - 1) * 50;
      const entries: LeaderboardEntry[] = result.items.map((c, i) => ({
        rank:      offset + i + 1,
        prev_rank: offset + i + 1,  // will be real delta when we add season history
        company:   c,
        km_season: c.km_season,
        income:    0,
        rating:    c.rating,
        trips:     0,
      }));
      return { entries, total: result.totalItems };
    },
  });
}
