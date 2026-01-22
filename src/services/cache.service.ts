import { CacheEntry } from '@/types';

type StorageType = 'local' | 'session';

function getStorage(type: StorageType): Storage {
  return type === 'local' ? localStorage : sessionStorage;
}

export const cacheService = {
  get<T>(key: string, type: StorageType = 'local'): T | null {
    try {
      const storage = getStorage(type);
      const item = storage.getItem(key);

      if (!item) return null;

      const entry: CacheEntry<T> = JSON.parse(item);
      const now = Date.now();

      if (now - entry.timestamp > entry.ttl) {
        storage.removeItem(key);
        return null;
      }

      return entry.data;
    } catch {
      return null;
    }
  },

  set<T>(key: string, data: T, ttl: number, type: StorageType = 'local'): void {
    try {
      const storage = getStorage(type);
      const entry: CacheEntry<T> = {
        data,
        timestamp: Date.now(),
        ttl,
      };
      storage.setItem(key, JSON.stringify(entry));
    } catch {
      // Storage might be full or unavailable
    }
  },

  remove(key: string, type: StorageType = 'local'): void {
    try {
      const storage = getStorage(type);
      storage.removeItem(key);
    } catch {
      // Ignore errors
    }
  },

  clear(type: StorageType = 'local'): void {
    try {
      const storage = getStorage(type);
      storage.clear();
    } catch {
      // Ignore errors
    }
  },

  has(key: string, type: StorageType = 'local'): boolean {
    return this.get(key, type) !== null;
  },
};
