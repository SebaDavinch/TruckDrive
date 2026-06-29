import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { pb } from '../lib/pb';
import type { Company, CompanyMember } from '../types';

export function useCompany(slug: string) {
  return useQuery({
    queryKey: ['company', slug],
    queryFn: () =>
      pb.collection('companies').getFirstListItem<Company>(`slug="${slug}"`, {
        expand: 'owner',
      }),
    enabled: !!slug,
  });
}

export function useMyCompany(userId: string | undefined) {
  return useQuery({
    queryKey: ['my-company', userId],
    queryFn: () =>
      pb.collection('companies').getFirstListItem<Company>(`owner="${userId}"`, {
        expand: 'owner',
      }),
    enabled: !!userId,
    retry: false,
  });
}

export function useCompanyMembers(companyId: string | undefined) {
  return useQuery({
    queryKey: ['company-members', companyId],
    queryFn: () =>
      pb.collection('company_members').getFullList<CompanyMember>({
        filter: `company="${companyId}"`,
        sort:   '-km_season',
        expand: 'user',
      }),
    enabled: !!companyId,
  });
}

export function useCreateCompany() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Company>) =>
      pb.collection('companies').create<Company>(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['my-company'] }),
  });
}

export function useUpdateCompany(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Company>) =>
      pb.collection('companies').update<Company>(id, data),
    onSuccess: (c) => {
      qc.invalidateQueries({ queryKey: ['company', c.slug] });
      qc.invalidateQueries({ queryKey: ['my-company'] });
    },
  });
}

export function useKickMember(companyId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (memberId: string) =>
      pb.collection('company_members').delete(memberId),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ['company-members', companyId] }),
  });
}
