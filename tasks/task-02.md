# ТЗ: Страница списка ролей (Roles List)

## 1. Цель
Реализовать страницу управления ролями проекта: просмотр, фильтрация, быстрый аудит permissions, подготовка к CRUD операциям. ТЗ ориентировано на нейросеть и e2e автотесты.

## 2. Термины
\- Role: сущность с name, uuid, description?, permissions: string[], systemFlag (system/internal), usersCount.  
\- System Role: предустановленная роль (нельзя удалить, частично ограничено редактирование).  
\- Permission: строковый код `"users.edit"`, `"orders.view"` и т.п.

## 3. Scope (входит)
\- UI `/roles` список.  
\- Поиск, фильтры, пагинация, сортировка.  
\- Просмотр permissions (чипы / expandable).  
\- Быстрые действия (view, edit, duplicate, delete \- по permissions).  
\- Интеграция с guard (permissions).  
\- Копирование UUID (иконка).  
\- Навигация в список пользователей с фильтром по role (link).

Не входит: форма создания/редактирования (отдельная страница), аудит логов.

## 4. Требуемые permissions
\- roles.view (видеть страницу).  
\- roles.create (кнопка "Новая роль").  
\- roles.update (кнопка "Редактировать").  
\- roles.delete (удаление не system).  
\- users.view (кликабельность счетчика usersCount).  
Отсутствие permission скрывает элемент (или disabled с `aria-disabled="true"` — оговорено ниже).

## 5. Пользовательские сценарии
1. Просмотр списка ролей при наличии roles.view.
2. Поиск по имени/части permission.
3. Фильтр: system / non-system / hasUsers (bool).
4. Раскрытие списка permissions роли (expand row / modal).
5. Копирование UUID (tooltip "Скопировано").
6. Клик по usersCount → переход `/users?roleUuid=<...>`.
7. Создание (redirect `/roles/new`) при наличии roles.create.
8. Duplicate → открытие `/roles/new?duplicate=<uuid>` (фронт формирует query).
9. Попытка удалить роль без users → success → исчезает из списка.
10. Попытка удалить роль с users → backend 409 CONFLICT → показ модалки с инструкцией (reassign).
11. Попытка удалить system роль → кнопка отсутствует.
12. Обновление списка по смене пагинации/сортировки без полной перезагрузки страницы.

## 6. UI Компоненты
Header: Title "Роли" + кнопка "Новая роль" (conditionally).  
Toolbar:  
\- Input search (placeholder "Поиск по названию или permission").  
\- Filter dropdown: System (all / only / exclude).  
\- Filter has users (checkbox).  
\- Clear filters.  
Table / Grid:  
Колонки:
1. Name (badge System если systemFlag=true).
2. UUID (иконка copy).
3. Permissions (count N, клик → expand inline panel со списком; >10 → scroll area).
4. Users (число, кликабельно при users.view).
5. CreatedAt (локализованный формат).
6. Actions (view, edit, duplicate, delete).  
   Empty State: "Ролей не найдено" + (если roles.create) CTA создать.  
   Loading State: skeleton rows.  
   Error State: блок с retry.  
   Pagination: page size selector (10/25/50), next/prev, total count.  
   Responsive: <720px коллапс в карточки (actions в kebab menu).

Accessibility:  
\- Focus ring для интерактивных.  
\- Клавиатурное управление expand (Enter/Space).  
\- aria-expanded на кнопке раскрытия permissions.

## 7. Состояния
\- loading  
\- loaded (with/without data)  
\- error (network/server)  
\- deleting (row-level)  
\- copying (uuid icon feedback)  
\- filtering/searching (debounced 300ms)

## 8. Валидация (клиент)
Search ≤ 100 символов, trim, lower-case для permission матчинга локально (или серверного запроса).  
Параметры пагинации: page ≥1, limit ∈ {10,25,50}.

## 9. API Контракты (примерные)
GET /roles  
Query: { projectUuid, search?, systemFlag?, hasUsers?, limit, offset, sort? (name|createdAt|usersCount), order? (ASC|DESC) }  
200: {
items: RoleDto[],
total: number,
limit: number,
offset: number
}

GET /roles/:uuid  
DELETE /roles/:uuid  
409 при delete если usersCount>0 → { error: ROLE_IN_USE, message, details: { usersCount } }

POST /roles (create)  
PATCH /roles/:uuid (update)

Тип RoleDto (минимум фронту):
```typescript
interface RoleDto {
  uuid: string;
  name: string;
  description?: string;
  permissions: string[];
  system: boolean;
  usersCount: number;
  createdAt: string;
}
```

Унифицированный формат ошибок как в auth ТЗ.

## 10. Локальное состояние (пример)
```typescript
rolesState = {
  items: RoleDto[],
  total: number,
  pagination: { limit, offset },
  filters: { search, systemFlag, hasUsers },
  sort: { field, order },
  loading: boolean,
  error?: string
}
```

## 11. Производительность
\- Debounce search 300ms.  
\- Кэш последнего набора (stale 60s) при возврате на страницу.  
\- Не запрашивать расширенные детали отдельно (permissions уже в основном DTO).

## 12. Логика permissions на UI
\- Отсутствует roles.view → redirect /403.  
\- Нет roles.create → скрыть кнопку "Новая роль".  
\- Нет roles.update → скрыть Edit, Duplicate.  
\- Нет roles.delete → скрыть Delete.  
\- users.view отсутствует → usersCount текст без ссылки (aria-disabled).

## 13. Ошибки (маппинг)
\- ROLE_IN_USE → "Нельзя удалить: есть назначенные пользователи (N)".  
\- ROLE_SYSTEM_IMMUTABLE (если backend вернёт при попытке мод/дел) → "Системная роль не изменяется".  
\- VALIDATION_ERROR → "Некорректные параметры фильтра".  
\- GENERIC / 5xx → "Ошибка загрузки. Повторите попытку."

## 14. UX детали
\- Expand permissions: первая колонка содержит caret.  
\- До 5 permissions показывать inline; >5 → "Показать (N)" + expand.  
\- Copy UUID: tooltip "UUID скопирован".  
\- Delete confirmation modal: текст + если usersCount>0 сервер вернул 409 — показать подсказку "Переназначьте пользователей на другую роль".

## 15. Data-testid
\- roles-page: корневой контейнер  
\- roles-create-btn  
\- roles-search  
\- roles-filter-system  
\- roles-filter-hasusers  
\- roles-table  
\- roles-row-\<uuid>  
\- roles-row-name-\<uuid>  
\- roles-row-perms-btn-\<uuid>  
\- roles-row-perms-panel-\<uuid>  
\- roles-row-users-\<uuid>  
\- roles-row-copy-\<uuid>  
\- roles-row-edit-\<uuid>  
\- roles-row-duplicate-\<uuid>  
\- roles-row-delete-\<uuid>  
\- roles-empty  
\- roles-error  
\- roles-pagination  
\- roles-delete-modal  
\- roles-conflict-hint

(Подстановка uuid без спецсимволов для тестов.)

## 16. E2E Сценарии
\- ROLES_001: Отображение списка с данными (roles.view).  
\- ROLES_002: Поиск по части имени → фильтр применяется.  
\- ROLES_003: Поиск по части permission → роль отображается.  
\- ROLES_004: Фильтр system=only показывает только systemFlag=true.  
\- ROLES_005: Expand permissions показывает полный список.  
\- ROLES_006: Копирование UUID → проверка clipboard (или визуальный tooltip).  
\- ROLES_007: Отсутствие roles.create скрывает кнопку создания.  
\- ROLES_008: Отсутствие roles.delete скрывает delete кнопки.  
\- ROLES_009: Delete не system роли без users → исчезает из DOM.  
\- ROLES_010: Delete роли с users → 409 → показ подсказки (roles-conflict-hint).  
\- ROLES_011: System роль не имеет delete кнопки.  
\- ROLES_012: Переход из usersCount клик → URL содержит roleUuid.  
\- ROLES_013: Пагинация меняет offset и обновляет таблицу.  
\- ROLES_014: Сортировка по usersCount DESC меняет порядок.  
\- ROLES_015: Нет roles.view → redirect /403.  
\- ROLES_016: Duplicate кнопка ведёт на /roles/new?duplicate=uuid.  
\- ROLES_017: Ошибка сети → блок errors + retry загружает успешно.  
\- ROLES_018: Debounce поиска (не более 1 запроса при быстром вводе).  
\- ROLES_019: Expand доступен клавиатурой (Enter).  
\- ROLES_020: users.view отсутствует → usersCount без ссылки.

## 17. Edge Cases
\- 0 permissions (пустой список) — показать "Нет permissions".  
\- Очень длинное имя (truncate + tooltip).  
\- Большое число permissions (>100) — ограничить высоту панели (scroll).  
\- Удаление одновременно в другой вкладке → повторный fetch → отсутствие роли.  
\- Переход напрямую с query (search, systemFlag) — парсинг и применение.

## 18. Безопасность
\- Не отображать внутренние технические поля кроме uuid.  
\- Исключить инъекции в search (сервер валидирует, фронт encode).  
\- Запрет массовых параллельных delete (disable row while pending).

## 19. Локализация
Все строки в словарь: roles.title, roles.search.placeholder, roles.empty, roles.error, roles.copy.success, roles.delete.confirm, roles.delete.conflict и т.д.

## 20. Метрики (опц.)
\- roles_list_load_ms  
\- roles_search_latency_ms  
\- roles_delete_success_count  
\- roles_delete_conflict_count

## 21. Критерии готовности
\- Все e2e ROLES_001–ROLES_020 зелёные.  
\- Permissions UI соответствует скрытию/disabled правилам.  
\- Пагинация и сортировка стабильны.  
\- Нет утечек (отменённые запросы при смене фильтров).  
\- Адаптив и accessibility базовые.

## 22. Минимальный пример Типов (фронт)
```typescript
type RoleSystemFlag = boolean;

interface RoleListQuery {
  search?: string;
  systemFlag?: 'only' | 'exclude' | 'all';
  hasUsers?: boolean;
  limit: number;
  offset: number;
  sort?: string;      // 'name' | 'createdAt' | 'usersCount'
  order?: 'ASC' | 'DESC';
}

interface RoleListResponse {
  items: RoleDto[];
  total: number;
  limit: number;
  offset: number;
}
```

Конец ТЗ.