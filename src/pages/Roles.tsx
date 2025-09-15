// filepath: /Users/kirillzolkin/WebstormProjects/CRM/adminka-booking-front/src/pages/Roles.tsx
import { useEffect, useMemo, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { useStores } from '@/hooks/useStores';
import { AppButton, AppBaseInput, AppTable, AppChip } from 'crm-ui';
import type { AppTableColumn } from 'crm-ui';
import { useNavigate, useSearchParams } from 'react-router-dom';
import type { RoleListItem } from '@/services/rolesApi';

interface DeleteState { uuid: string; name: string; }

export const RolesPage = observer(() => {
  const { rolesStore } = useStores();
  const { authStore } = useStores();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [deleteState, setDeleteState] = useState<DeleteState | null>(null);
  const [copiedUuid, setCopiedUuid] = useState<string | null>(null);

  // Ранняя проверка прав доступа
  if (!authStore.hasPermission('roles.view')) {
    // Страница защищена, перенаправляем
    navigate('/403', { replace: true });
    return null;
  }

  // Инициализация из query
  useEffect(() => {
    let changed = false;
    const search = searchParams.get('search');
    const systemFlagParam = searchParams.get('systemFlag');
    const systemFlag = systemFlagParam === 'only' || systemFlagParam === 'exclude' || systemFlagParam === 'all' ? systemFlagParam : null;
    const hasUsers = searchParams.get('hasUsers');
    if (search && search !== rolesStore.filters.search) { rolesStore.filters.search = search; changed = true; }
    if (systemFlag && systemFlag !== rolesStore.filters.systemFlag) { rolesStore.filters.systemFlag = systemFlag; changed = true; }
    if (hasUsers === 'true' && rolesStore.filters.hasUsers !== true) { rolesStore.filters.hasUsers = true; changed = true; }
    if (changed) rolesStore.fetch(true); else rolesStore.ensureLoaded();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Синхронизация query при изменениях фильтров
  useEffect(() => {
    const p: Record<string, string> = {};
    if (rolesStore.filters.search) p.search = rolesStore.filters.search;
    if (rolesStore.filters.systemFlag !== 'all') p.systemFlag = rolesStore.filters.systemFlag;
    if (rolesStore.filters.hasUsers) p.hasUsers = 'true';
    setSearchParams(p, { replace: true });
  }, [rolesStore.filters.search, rolesStore.filters.systemFlag, rolesStore.filters.hasUsers, setSearchParams]);

  const { items, loading, error, offset, limit, total, filters, sort, expandedUuid, deletingUuid } = rolesStore;

  const handleCopy = (uuid: string) => {
    navigator.clipboard?.writeText(uuid).then(() => {
      setCopiedUuid(uuid);
      setTimeout(() => { setCopiedUuid(curr => curr === uuid ? null : curr); }, 1500);
    }).catch(() => {});
  };

  const columns = useMemo<AppTableColumn<RoleListItem>[]>(() => [
    { label: 'Название', field: 'name', render: (r) => (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span data-testid={`roles-row-name-${r.uuid}`}>{r.name}</span>
        {r.system && <AppChip label="System" color="secondary" />}
      </div>
    ) },
    { label: 'UUID', field: 'uuid', render: (r) => (
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <span style={{ fontFamily: 'monospace', fontSize: 12 }}>{r.uuid}</span>
        <AppButton
          data-testid={`roles-row-copy-${r.uuid}`}
          size="small"
          variant="text"
          color="secondary"
          onClick={(e) => { e.stopPropagation(); handleCopy(r.uuid); }}
        >{copiedUuid === r.uuid ? '✔' : '⧉'}</AppButton>
      </div>
    ) },
    { label: 'Permissions', field: 'permissions', render: (r) => {
      const count = r.permissions?.length || 0;
      const isExpanded = expandedUuid === r.uuid;
      return (
        <div>
          <AppButton
            variant="text"
            color="primary"
            size="small"
            data-testid={`roles-row-perms-btn-${r.uuid}`}
            aria-expanded={isExpanded}
            onClick={(e) => { e.stopPropagation(); rolesStore.toggleExpand(r.uuid); }}
          >{isExpanded ? 'Скрыть' : `Показать (${count})`}</AppButton>
          {isExpanded && (
            <div
              data-testid={`roles-row-perms-panel-${r.uuid}`}
              style={{
                marginTop: 8,
                maxHeight: 180,
                overflow: 'auto',
                padding: 8,
                border: '1px solid #e5e7eb',
                borderRadius: 4,
                background: '#fff'
              }}
            >
              {count === 0 && <div style={{ fontSize: 12, opacity: 0.7 }}>Нет permissions</div>}
              {r.permissions?.map(p => (
                <div key={p} style={{ fontSize: 12, padding: '2px 0', fontFamily: 'monospace' }}>{p}</div>
              ))}
            </div>
          )}
        </div>
      );
    } },
    { label: 'Users', field: 'usersCount', render: (r) => {
      const c = r.usersCount ?? 0;
      const clickable = rolesStore.canViewUsers && c > 0;
      return clickable ? (
        <AppButton
          data-testid={`roles-row-users-${r.uuid}`}
          variant="text" size="small"
          onClick={(e) => { e.stopPropagation(); navigate(`/users?roleUuid=${r.uuid}`); }}
        >{c}</AppButton>
      ) : <span data-testid={`roles-row-users-${r.uuid}`}>{c}</span>;
    } },
    { label: 'Создана', field: 'createdAt', type: 'datetime', render: (r) => new Date(r.createdAt).toLocaleString() },
    { label: 'Действия', field: 'actions', render: (r) => {
      return (
        <div style={{ display: 'flex', gap: 4 }}>
          {rolesStore.canUpdate && (
            <AppButton
              size="small"
              variant="text"
              data-testid={`roles-row-edit-${r.uuid}`}
              onClick={(e) => { e.stopPropagation(); navigate(`/roles/${r.uuid}`); }}
            >Edit</AppButton>
          )}
          {rolesStore.canUpdate && (
            <AppButton
              size="small"
              variant="text"
              data-testid={`roles-row-duplicate-${r.uuid}`}
              onClick={(e) => { e.stopPropagation(); navigate(`/roles/new?duplicate=${r.uuid}`); }}
            >Duplicate</AppButton>
          )}
          {rolesStore.canDelete && !r.system && (
            <AppButton
              size="small"
              variant="text"
              color="red"
              disabled={deletingUuid === r.uuid}
              data-testid={`roles-row-delete-${r.uuid}`}
              onClick={(e) => { e.stopPropagation(); setDeleteState({ uuid: r.uuid, name: r.name }); }}
            >{deletingUuid === r.uuid ? '...' : 'Delete'}</AppButton>
          )}
        </div>
      );
    } }
  ], [rolesStore, navigate, expandedUuid, deletingUuid, copiedUuid]);

  const page = Math.floor(offset / limit) + 1;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <div data-testid="roles-page" className="page">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h1 style={{ margin: 0 }}>Роли</h1>
          {rolesStore.canCreate && (
            <AppButton data-testid="roles-create-btn" onClick={() => navigate('/roles/new')}>Новая роль</AppButton>
          )}
        </div>

        <div className="card" style={{ marginBottom: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <div style={{ minWidth: 220 }}>
              <AppBaseInput
                data-testid="roles-search"
                label="Поиск"
                placeholder="Поиск по названию или permission"
                value={filters.search}
                onChange={(v) => rolesStore.setSearch(String(v))}
              />
            </div>
            <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
              <span style={{ fontSize: 12, opacity: 0.7 }}>System:</span>
              {(['all','only','exclude'] as const).map(flag => (
                <AppButton
                  key={flag}
                  size="small"
                  variant="outline"
                  color={filters.systemFlag === flag ? 'primary' : 'secondary'}
                  data-testid="roles-filter-system"
                  onClick={() => rolesStore.setSystemFlag(flag)}
                >{flag}</AppButton>
              ))}
            </div>
            <div>
              <AppButton
                size="small"
                variant="outline"
                color={filters.hasUsers ? 'primary' : 'secondary'}
                data-testid="roles-filter-hasusers"
                onClick={() => rolesStore.toggleHasUsers()}
              >Has Users</AppButton>
            </div>
            <div>
              <AppButton size="small" variant="text" color="secondary" onClick={() => rolesStore.clearFilters()}>Сброс</AppButton>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {[10,25,50].map(l => (
                <AppButton
                  key={l}
                  size="small"
                  variant="outline"
                  color={limit === l ? 'primary' : 'secondary'}
                  onClick={() => rolesStore.setLimit(l)}
                >{l}</AppButton>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {(['name','createdAt','usersCount'] as const).map(f => (
                <AppButton
                  key={f}
                  size="small"
                  variant="outline"
                  color={sort.field === f ? 'primary' : 'secondary'}
                  onClick={() => rolesStore.setSortField(f)}
                >{f}</AppButton>
              ))}
              <AppButton size="small" variant="outline" color="secondary" onClick={() => rolesStore.toggleSortOrder()}>{sort.order}</AppButton>
            </div>
            <div style={{ fontSize: 12, opacity: 0.7 }}>Всего: {total}</div>
          </div>
        </div>

        {error && (
          <div data-testid="roles-error" className="card" style={{ borderColor: '#fecaca', background: '#fff1f2', color: '#b91c1c', marginBottom: 16 }}>
            {error} <AppButton size="small" variant="text" color="secondary" onClick={() => rolesStore.fetch()}>Retry</AppButton>
          </div>
        )}

        <div className="card" data-testid="roles-table" style={{ overflowX: 'auto' }}>
          {loading && items.length === 0 ? (
            <div style={{ padding: 24, textAlign: 'center', fontSize: 14 }}>Загрузка…</div>
          ) : (
            <AppTable
              columns={columns}
              rows={items}
              emptyPlaceholder={<div data-testid="roles-empty" style={{ padding: 24 }}>Ролей не найдено</div>}
              zebra bordered
            />
          )}

          <div data-testid="roles-pagination" style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <AppButton variant="outline" color="secondary" size="small" disabled={offset === 0 || loading} onClick={() => rolesStore.prevPage()}>Prev</AppButton>
              <AppButton variant="outline" color="secondary" size="small" disabled={offset + limit >= total || loading} onClick={() => rolesStore.nextPage()}>Next</AppButton>
            </div>
            <div style={{ fontSize: 12 }}>Стр: {page} / {totalPages}</div>
          </div>
        </div>
      </div>

      {deleteState && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div className="card" data-testid="roles-delete-modal" style={{ maxWidth: 420, width: '100%' }}>
            <h3 style={{ marginTop: 0 }}>Удалить роль</h3>
            <p style={{ fontSize: 14 }}>Вы уверены что хотите удалить роль <strong>{deleteState.name}</strong>?</p>
            {rolesStore.deleteConflictFor === deleteState.uuid && (
              <div data-testid="roles-conflict-hint" style={{ fontSize: 12, color: '#b45309', background: '#fffbeb', border: '1px solid #fcd34d', padding: 8, borderRadius: 4, marginBottom: 8 }}>
                Нельзя удалить: есть назначенные пользователи ({rolesStore.deleteConflictUsersCount ?? 0}). Переназначьте на другую роль.
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <AppButton size="small" variant="outline" color="secondary" onClick={() => setDeleteState(null)}>Отмена</AppButton>
              <AppButton
                size="small"
                variant="filled"
                color="red"
                onClick={() => {
                  rolesStore.delete(deleteState.uuid).then(() => {
                    if (!rolesStore.deleteConflictFor) setDeleteState(null);
                  });
                }}
                disabled={rolesStore.deletingUuid === deleteState.uuid}
              >{rolesStore.deletingUuid === deleteState.uuid ? '...' : 'Удалить'}</AppButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});
