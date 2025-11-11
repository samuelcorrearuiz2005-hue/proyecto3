import { Injectable } from '@angular/core';
import { Item } from './items.service';

const KEY_USERNAME = 'miapp_username_v1';
const KEY_FAVORITES = 'miapp_favorites_v1';

@Injectable({ providedIn: 'root' })
export class AppSettingsService {
  getUsername(): string | null { return localStorage.getItem(KEY_USERNAME); }
  setUsername(name: string) { localStorage.setItem(KEY_USERNAME, name); }
  getFavorites(): Item[] {
    const raw = localStorage.getItem(KEY_FAVORITES); return raw ? JSON.parse(raw) : [];
  }
  setFavorites(items: Item[]) { localStorage.setItem(KEY_FAVORITES, JSON.stringify(items)); }
}
