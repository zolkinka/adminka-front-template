// filepath: /Users/kirillzolkin/WebstormProjects/CRM/adminka-booking-front/src/stores/RolesStore.ts
import { makeAutoObservable, runInAction } from 'mobx';
import type { RoleListItem, RoleListQuery } from '@/services/rolesApi';
import { rolesList, roleDelete } from '@/services/rolesApi';

interface FiltersState {
  search: string;
  systemFlag: 'only' | 'exclude' | 'all';
  hasUsers: boolean;
}
interface SortState { field: 'name' | 'createdAt' | 'usersCount'; order: 'ASC' | 'DESC'; }

export class RolesStore {
  private getProjectUuid: () => string | null;
  private hasPermissionFn: (p: string) => boolean;

  items: RoleListItem[] = [];
  total = 0;
  offset = 0;
  limit = 10;
  filters: FiltersState = { search: '', systemFlag: 'all', hasUsers: false };
  sort: SortState = { field: 'createdAt', order: 'DESC' };
  loading = false;
  error: string | null = null;
  lastLoadedAt: number | null = null;
  cacheTtlMs = 60_000;
  expandedUuid: string | null = null;
  deletingUuid: string | null = null;
  deleteConflictUsersCount: number | null = null;
  deleteConflictFor: string | null = null;
  searchDebounceTimer: ReturnType<typeof setTimeout> | null = null;
  fetchToken = 0;

  constructor(getProjectUuid: () => string | null, hasPermissionFn: (p: string) => boolean) {
    this.getProjectUuid = getProjectUuid;
    this.hasPermissionFn = hasPermissionFn;
    makeAutoObservable(this, {}, { autoBind: true });
  }

  get isEmpty() { return !this.loading && this.items.length === 0; }
  get canCreate() { return this.hasPermissionFn('roles.create'); }
  get canUpdate() { return this.hasPermissionFn('roles.update'); }
  get canDelete() { return this.hasPermissionFn('roles.delete'); }
  get canViewUsers() { return this.hasPermissionFn('users.view'); }

  ensureLoaded() {
    if (this.lastLoadedAt && Date.now() - this.lastLoadedAt < this.cacheTtlMs && this.items.length > 0) return;
    this.fetch(true);
  }

  setSearch(val: string) {
    const v = val.trim().slice(0, 100); // валидация по ТЗ
    this.filters.search = v;
    if (this.searchDebounceTimer) clearTimeout(this.searchDebounceTimer);
    this.searchDebounceTimer = setTimeout(() => { this.fetch(true); }, 300);
  }

  setSystemFlag(flag: 'only' | 'exclude' | 'all') {
    this.filters.systemFlag = flag; this.fetch(true);
  }
  toggleHasUsers() { this.filters.hasUsers = !this.filters.hasUsers; this.fetch(true); }
  clearFilters() {
    this.filters = { search: '', systemFlag: 'all', hasUsers: false }; this.fetch(true);
  }
  setSortField(field: SortState['field']) { this.sort.field = field; this.fetch(true); }
  toggleSortOrder() { this.sort.order = this.sort.order === 'ASC' ? 'DESC' : 'ASC'; this.fetch(true); }
  setLimit(l: number) { if (![10,25,50].includes(l)) return; this.limit = l; this.fetch(true); }
  setPage(page: number) { if (page < 1) return; this.offset = (page - 1) * this.limit; this.fetch(); }
  nextPage() { if (this.offset + this.limit >= this.total) return; this.offset += this.limit; this.fetch(); }
  prevPage() { if (this.offset === 0) return; this.offset = Math.max(0, this.offset - this.limit); this.fetch(); }

  toggleExpand(uuid: string) { this.expandedUuid = this.expandedUuid === uuid ? null : uuid; }

  async fetch(reset = false) {
    if (this.loading) return;
    if (reset) this.offset = 0;
    const projectUuid = this.getProjectUuid();
    if (!projectUuid) { runInAction(() => { this.error = 'Project UUID отсутствует'; }); return; }
    const query: RoleListQuery = {
      search: this.filters.search || undefined,
      systemFlag: this.filters.systemFlag,
      hasUsers: this.filters.hasUsers || undefined,
      limit: this.limit,
      offset: this.offset,
      sort: this.sort.field,
      order: this.sort.order
    };
    this.loading = true; this.error = null; const token = ++this.fetchToken;
    try {
      const res = await rolesList(projectUuid, query);
      if (token !== this.fetchToken) return; // устаревший
      runInAction(() => {
        this.items = res.items;
        this.total = res.total;
        this.lastLoadedAt = Date.now();
      });
    } catch (e: unknown) {
      if (token !== this.fetchToken) return;
      const message = e instanceof Error ? e.message : 'Ошибка загрузки';
      runInAction(() => { this.error = message; });
    } finally {
      // Всегда снимаем флаг загрузки (другой запрос может его снова включить)
      runInAction(() => { this.loading = false; });
    }
  }

  async delete(uuid: string) {
    if (!this.canDelete) return;
    if (this.deletingUuid) return;
    const projectUuid = this.getProjectUuid();
    if (!projectUuid) return;
    this.deletingUuid = uuid;
    this.deleteConflictFor = null; this.deleteConflictUsersCount = null;
    const res = await roleDelete(projectUuid, uuid);
    if (res.success) {
      runInAction(() => { this.items = this.items.filter(i => i.uuid !== uuid); this.total = Math.max(0, this.total - 1); });
    } else if (res.conflict) {
      runInAction(() => { this.deleteConflictFor = uuid; this.deleteConflictUsersCount = res.usersCount ?? null; });
    } else {
      runInAction(() => { this.error = res.message || 'Ошибка удаления'; });
    }
    runInAction(() => { this.deletingUuid = null; });
  }
}