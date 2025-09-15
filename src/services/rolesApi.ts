// filepath: /Users/kirillzolkin/WebstormProjects/CRM/adminka-booking-front/src/services/rolesApi.ts
// Дополнительный API слой для roles согласно ТЗ task-02 (фильтры / сортировка),
// т.к. сгенерированный клиент пока не содержит этих query параметров.
import { OpenAPI } from '@/services/api-client/core/OpenAPI';
import { request as __request } from '@/services/api-client/core/request';
import type { CancelablePromise } from '@/services/api-client/core/CancelablePromise';
import type { RoleResponseDto } from '@/services/api-client/types.gen';
import { ApiError } from '@/services/api-client/core/ApiError';

export interface RoleListQuery {
  search?: string;
  systemFlag?: 'only' | 'exclude' | 'all';
  hasUsers?: boolean;
  limit: number;
  offset: number;
  sort?: 'name' | 'createdAt' | 'usersCount';
  order?: 'ASC' | 'DESC';
}

export interface RoleListResponse {
  items: RoleListItem[];
  total: number;
  limit: number;
  offset: number;
}

// Расширяем бэкенд RoleResponseDto полями из ТЗ (system, usersCount)
// Пока сервер их не возвращает — помечаем optional и заполняем стабами.
export interface RoleListItem extends RoleResponseDto {
  system?: boolean; // systemFlag по ТЗ
  usersCount?: number;
}

interface RawListShape { data?: RoleResponseDto[]; items?: RoleResponseDto[]; total?: number; count?: number; }

export const rolesList = (projectUuid: string, q: RoleListQuery): CancelablePromise<RoleListResponse> => {
  const p: Promise<RoleListResponse> = __request(OpenAPI, {
    method: 'GET',
    url: '/api/v1/roles',
    headers: { 'X-Project-UUID': projectUuid },
    query: {
      search: q.search || undefined,
      systemFlag: q.systemFlag && q.systemFlag !== 'all' ? q.systemFlag : undefined,
      hasUsers: typeof q.hasUsers === 'boolean' ? String(q.hasUsers) : undefined,
      limit: q.limit,
      offset: q.offset,
      sort: q.sort,
      order: q.order
    }
  }).then((raw: unknown) => {
    const r = raw as RawListShape;
    const data: RoleResponseDto[] = Array.isArray(r?.data) ? r.data : Array.isArray(r?.items) ? r.items : [];
    const total: number = typeof r?.total === 'number' ? r.total : (typeof r?.count === 'number' ? r.count : data.length);
    const items: RoleListItem[] = data.map((role) => {
      const rec = role as Record<string, unknown>;
      const sys = rec.system ?? rec.systemFlag;
      const usersCountRaw = rec.usersCount;
      return {
        ...role,
        system: Boolean(sys),
        usersCount: typeof usersCountRaw === 'number' ? usersCountRaw : 0
      };
    });
    return { items, total, limit: q.limit, offset: q.offset };
  });
  return p as CancelablePromise<RoleListResponse>;
};

export const roleDelete = async (projectUuid: string, uuid: string) => {
  try {
    await __request(OpenAPI, {
      method: 'DELETE',
      url: '/api/v1/roles/{uuid}',
      path: { uuid },
      headers: { 'X-Project-UUID': projectUuid }
    });
    return { success: true as const };
  } catch (e) {
    if (e instanceof ApiError) {
      const body = e.body as { error?: string; code?: string; message?: string; details?: { usersCount?: number } } | undefined;
      const code = body?.error || body?.code;
      const usersCount = body?.details?.usersCount;
      if (e.status === 409) {
        return { success: false as const, conflict: true, code, usersCount, message: body?.message || 'Роль используется' };
      }
      return { success: false as const, code, message: body?.message || e.message };
    }
    return { success: false as const, message: e instanceof Error ? e.message : 'Delete error' };
  }
};