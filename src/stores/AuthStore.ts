import { makeAutoObservable } from 'mobx';
import { OpenAPI } from '@/services/api-client/core/OpenAPI';
import { authLogin } from '@/services/api-client/sdk.gen';
import type { UserResponseDto } from '@/services/api-client/types.gen';
import { ApiError } from '@/services/api-client/core/ApiError';

export interface User {
  uuid: string;
  email: string;
  name: string;
  role: {
    uuid: string;
    name: string;
    type: string;
    permissions: string[];
  };
  project: {
    uuid: string;
    name: string;
    description?: string;
  };
}

const ERROR_MAP: Record<string, string> = {
  INVALID_CREDENTIALS: 'Неверный email или пароль',
  ACCOUNT_LOCKED: 'Аккаунт временно заблокирован',
  TOO_MANY_ATTEMPTS: 'Слишком много попыток. Подождите.',
};

const ACCESS_KEY = 'auth.accessToken';
const USER_KEY = 'auth.user';
const PROJECT_KEY = 'auth.projectUuid';

export class AuthStore {
  user: User | null = null;
  token: string | null = null; // access token только в памяти
  accessExpiresAt: number | null = null; // epoch ms если сервер станет возвращать expiresIn
  loading = false;
  error: string | null = null;
  isAuthenticated = false;
  lastErrorCode: string | null = null;

  constructor() {
    makeAutoObservable(this);
    this.initializeAuth();
    this.hydrate();
  }

  initializeAuth() {
    // Удаляем устаревший localStorage jwt если когда‑то использовался
    const legacyToken = localStorage.getItem('jwt');
    if (legacyToken) localStorage.removeItem('jwt');
  }

  hydrate() {
    try {
      const storedToken = sessionStorage.getItem(ACCESS_KEY);
      const storedUser = sessionStorage.getItem(USER_KEY);
      const projectUuid = sessionStorage.getItem(PROJECT_KEY);
      if (storedToken && storedUser) {
        this.token = storedToken;
        OpenAPI.TOKEN = storedToken;
        if (projectUuid) OpenAPI.HEADERS = { 'X-Project-UUID': projectUuid };
        const parsed: User = JSON.parse(storedUser);
        this.user = parsed;
        this.isAuthenticated = true;
      }
    } catch {
      // Если парсинг сломался — очищаем
      sessionStorage.removeItem(ACCESS_KEY);
      sessionStorage.removeItem(USER_KEY);
      sessionStorage.removeItem(PROJECT_KEY);
    }
  }

  private persist() {
    if (this.token && this.user) {
      sessionStorage.setItem(ACCESS_KEY, this.token);
      sessionStorage.setItem(USER_KEY, JSON.stringify(this.user));
      sessionStorage.setItem(PROJECT_KEY, this.user.project.uuid);
    }
  }

  resetError() {
    this.error = null;
    this.lastErrorCode = null;
  }

  // Выполнить вход
  async login(rawEmail: string, password: string, remember?: boolean) {
    // remember пока не поддерживается бэкендом; читаем чтобы подавить TS warning
    void remember;
    this.loading = true;
    this.resetError();
    const email = rawEmail.trim().toLowerCase();
    try {
      const res = await authLogin({ requestBody: { email, password /* remember флаг отсутствует в swagger пока */ } });

      this.token = res.accessToken;
      this.isAuthenticated = true;
      OpenAPI.TOKEN = res.accessToken;
      OpenAPI.HEADERS = { 'X-Project-UUID': res.projectUuid };

      const mappedUser = this.mapAuthUser(res.user, res.projectUuid);
      this.user = mappedUser;
      this.persist();

      // Не сохраняем токен. Пользователь при перезагрузке потребует relogin пока нет refresh flow.
      return { success: true };
    } catch (e: unknown) {
      let userMessage = 'Ошибка входа';
      let code: string | undefined;
      if (e instanceof ApiError) {
        const body = e.body as { error?: string; code?: string; message?: string; details?: { retryAfterSec?: number } } | undefined;
        if (body && typeof body === 'object') {
          code = body.error || body.code;
          if (code && ERROR_MAP[code]) {
            userMessage = ERROR_MAP[code];
          } else if (typeof body.message === 'string') {
            // Маппинг 401 generic
            if (/invalid credentials/i.test(body.message)) {
              userMessage = ERROR_MAP.INVALID_CREDENTIALS;
              code = 'INVALID_CREDENTIALS';
            } else {
              userMessage = body.message;
            }
          }
          // ACCOUNT_LOCKED с details.retryAfterSec
          if (code === 'ACCOUNT_LOCKED' && body.details?.retryAfterSec) {
            const minutes = Math.ceil(body.details.retryAfterSec / 60);
            userMessage = `Аккаунт временно заблокирован. Повторите через ${minutes} мин.`;
          }
        } else if (e.message) {
          userMessage = e.message;
        }
      } else if (e instanceof Error) {
        userMessage = e.message;
      }
      this.error = userMessage;
      this.lastErrorCode = code || null;
      this.isAuthenticated = false;
      this.token = null;
      return { success: false, error: userMessage, code };
    } finally {
      this.loading = false;
    }
  }

  logout() {
    this.user = null;
    this.token = null;
    this.isAuthenticated = false;
    this.error = null;
    this.lastErrorCode = null;
    OpenAPI.TOKEN = undefined;
    OpenAPI.HEADERS = {};
    sessionStorage.removeItem(ACCESS_KEY);
    sessionStorage.removeItem(USER_KEY);
    sessionStorage.removeItem(PROJECT_KEY);
  }

  hasPermission(permission: string): boolean {
    const role = this.user?.role;
    if (!role) return false;
    if (role.type?.toUpperCase() === 'ADMIN') return true;
    const target = permission.toLowerCase();
    return (role.permissions || []).some(p => p.toLowerCase() === target);
  }

  get currentProjectUuid(): string | null {
    return this.user?.project?.uuid || null;
  }

  private mapAuthUser(user: UserResponseDto, projectUuid: string): User {
    return {
      uuid: user.uuid,
      email: user.email,
      name: user.name,
      role: {
        uuid: user.role?.uuid ?? '',
        name: user.role?.name ?? '',
        type: user.role?.type ?? '',
        permissions: user.role?.permissions ?? []
      },
      project: {
        uuid: projectUuid,
        name: ''
      }
    };
  }
}