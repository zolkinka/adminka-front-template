import { AppSingleSelect } from 'crm-ui';
import { rolesFindAll } from '@/services/api-client/sdk.gen';
import type { RoleResponseDto } from '@/services/api-client/types.gen';
import { useCachedPaginatedOptions } from '@/hooks/useCachedPaginatedOptions';
import { useMemo } from 'react';

/**
 * RoleSelect
 * Использует официальный эндпоинт rolesFindAll для получения списка ролей проекта.
 * Реализована простая пагинация (загружаем все страницы последовательно).
 */
interface RoleSelectProps {
  value?: string;
  onChange?(roleUuid: string | undefined): void;
  projectUuid?: string | null;
  disabled?: boolean;
  error?: string;
  label?: string;
}

export const RoleSelect = ({ value, onChange, projectUuid, disabled, error, label = 'Роль' }: RoleSelectProps) => {
  const { options, loading } = useCachedPaginatedOptions({
    cacheKey: projectUuid ? `roles:${projectUuid}` : undefined,
    enabled: !!projectUuid,
    fetchPage: async (offset, limit) => {
      if (!projectUuid) return { items: [], hasMore: false };
      const res = await rolesFindAll({ xProjectUuid: projectUuid, limit, offset });
      return { items: res.data, hasMore: res.hasMore };
    },
    mapItem: (r: RoleResponseDto) => ({ label: r.name, value: r.uuid })
  });

  const selected = useMemo(() => options.find(o => o.value === value), [options, value]);

  return (
    <AppSingleSelect
      label={label}
      value={selected}
      options={options}
      placeholder={loading ? 'Загрузка ролей…' : 'Выберите роль'}
      disabled={disabled || loading || !projectUuid}
      onChange={(opt) => onChange?.(opt?.value)}
      error={error}
    />
  );
};