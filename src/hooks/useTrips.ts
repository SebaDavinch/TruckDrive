import { useQuery } from '@tanstack/react-query';
import { pb } from '../lib/pb';
import type { Trip } from '../types';

export function useMyTrips(userId: string | undefined, page = 1) {
  return useQuery({
    queryKey: ['trips', userId, page],
    queryFn: () =>
      pb.collection('trips').getList<Trip>(page, 20, {
        filter: `user="${userId}"`,
        sort:   '-created',
        expand: 'company',
      }),
    enabled: !!userId,
  });
}

export function useCompanyTrips(companyId: string | undefined, page = 1) {
  return useQuery({
    queryKey: ['company-trips', companyId, page],
    queryFn: () =>
      pb.collection('trips').getList<Trip>(page, 20, {
        filter: `company="${companyId}"`,
        sort:   '-created',
        expand: 'user',
      }),
    enabled: !!companyId,
  });
}

export function useCompanyStats(companyId: string | undefined) {
  return useQuery({
    queryKey: ['company-stats', companyId],
    queryFn: async () => {
      const [week, month] = await Promise.all([
        pb.collection('trips').getList<Trip>(1, 1, {
          filter: `company="${companyId}" && created >= "${sevenDaysAgo()}"`,
        }),
        pb.collection('trips').getList<Trip>(1, 1, {
          filter: `company="${companyId}" && created >= "${thirtyDaysAgo()}"`,
        }),
      ]);
      return { week: week.totalItems, month: month.totalItems };
    },
    enabled: !!companyId,
  });
}

function sevenDaysAgo() {
  const d = new Date(); d.setDate(d.getDate() - 7); return d.toISOString().slice(0, 10);
}
function thirtyDaysAgo() {
  const d = new Date(); d.setDate(d.getDate() - 30); return d.toISOString().slice(0, 10);
}
