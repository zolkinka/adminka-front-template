import { makeAutoObservable } from 'mobx';
import { AuthStore } from './AuthStore';
import { RolesStore } from './RolesStore';

export class RootStore {
  authStore: AuthStore;
  rolesStore: RolesStore;

  constructor() {
    makeAutoObservable(this);
    this.authStore = new AuthStore();
    this.rolesStore = new RolesStore(() => this.authStore.currentProjectUuid, (perm: string) => this.authStore.hasPermission(perm));
  }
}

export const rootStore = new RootStore();